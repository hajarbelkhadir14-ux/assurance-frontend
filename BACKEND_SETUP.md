# Backend Laravel — Routes & Contrôleur Admin

Copie ces fichiers dans ton projet Laravel (généralement dans `assurance-backend/` ou `api/`).

---

## 1. Routes API (`routes/api.php`)

Ajoute ces lignes dans `routes/api.php` :

```php
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\SinistreController;
use App\Http\Controllers\EmployeController;
use App\Http\Controllers\ExpertController;
use App\Http\Controllers\ClientController;

/* ========================== AUTH PUBLIC ========================== */
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']); // Seulement pour client si tu veux

/* ========================== AUTH PROTECTED ========================== */
Route::middleware('auth:sanctum')->group(function () {

    // --- Admin uniquement ---
    Route::middleware('role:admin')->prefix('admin')->group(function () {
        Route::get('/users', [AdminController::class, 'indexUsers']);
        Route::post('/users', [AdminController::class, 'storeUser']);
        Route::put('/users/{id}', [AdminController::class, 'updateUser']);
        Route::delete('/users/{id}', [AdminController::class, 'deleteUser']);
        Route::get('/stats-globales', [AdminController::class, 'statsGlobales']);
        Route::get('/stats-mensuelles', [AdminController::class, 'statsMensuelles']);
        Route::get('/recent-users', [AdminController::class, 'recentUsers']);
        Route::get('/sinistres', [AdminController::class, 'listSinistres']);
        Route::get('/sinistres/{id}', [AdminController::class, 'showSinistre']);
        Route::put('/sinistres/{id}/statut', [AdminController::class, 'updateStatut']);
    });

    // --- Employé ---
    Route::middleware('role:employe')->prefix('employe')->group(function () {
        Route::get('/stats', [EmployeController::class, 'stats']);
        Route::get('/sinistres', [EmployeController::class, 'listSinistres']);
        Route::get('/sinistre/{id}', [EmployeController::class, 'showSinistre']);
        Route::put('/sinistre/{id}/statut', [EmployeController::class, 'updateStatut']);
        Route::get('/clients', [EmployeController::class, 'listClients']);
        Route::get('/clients/{id}/historique', [EmployeController::class, 'clientHistorique']);
    });

    // --- Expert ---
    Route::middleware('role:expert')->prefix('expert')->group(function () {
        Route::get('/sinistres', [ExpertController::class, 'myAssignments']);
        Route::get('/sinistres/{id}', [ExpertController::class, 'showSinistre']);
        Route::post('/sinistres/{id}/rapport', [ExpertController::class, 'submitReport']);
        Route::put('/sinistres/{id}/rapport', [ExpertController::class, 'updateReport']);
        Route::get('/archives', [ExpertController::class, 'archives']);
    });

    // --- Client ---
    Route::middleware('role:client')->prefix('client')->group(function () {
        Route::get('/dashboard', [ClientController::class, 'dashboard']);
        Route::get('/sinistres', [ClientController::class, 'mySinistres']);
        Route::get('/sinistres/{id}', [ClientController::class, 'showSinistre']);
        Route::get('/sinistres/{id}/pdf', [ClientController::class, 'downloadPDF']);
    });

    // --- Commun (tous les utilisateurs authentifiés) ---
    Route::get('/dashboard-stats', [ClientController::class, 'dashboardStats']);
    Route::get('/user/profile', [AuthController::class, 'profile']);
    Route::put('/user/update-profile', [AuthController::class, 'updateProfile']);
    Route::put('/user/update-password', [AuthController::class, 'updatePassword']);
    Route::post('/sinistres', [SinistreController::class, 'store']);
    Route::put('/sinistres/{id}', [SinistreController::class, 'update']);
    Route::delete('/sinistres/{id}', [SinistreController::class, 'destroy']);
    Route::post('/logout', [AuthController::class, 'logout']);
});
```

---

## 2. Middleware `RoleMiddleware` (`app/Http/Middleware/RoleMiddleware.php`)

```php
<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class RoleMiddleware
{
    public function handle(Request $request, Closure $next, $role)
    {
        if (!$request->user() || $request->user()->role !== $role) {
            return response()->json(['message' => 'Accès interdit.'], 403);
        }
        return $next($request);
    }
}
```

Enregistre-le dans `app/Http/Kernel.php` :
```php
protected $routeMiddleware = [
    // ... autres middlewares
    'role' => \App\Http\Middleware\RoleMiddleware::class,
];
```

---

## 3. Contrôleur Admin (`app/Http/Controllers/AdminController.php`)

```php
<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Sinistre;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class AdminController extends Controller
{
    /* ==================== GESTION DES UTILISATEURS ==================== */

    public function indexUsers()
    {
        $users = User::select('id', 'name', 'email', 'role', 'created_at')
                     ->orderBy('created_at', 'desc')
                     ->get();
        return response()->json($users);
    }

    public function storeUser(Request $request)
    {
        $validated = $request->validate([
            'name'     => 'required|string|max:255',
            'email'    => 'required|email|unique:users,email',
            'password' => 'required|string|min:8',
            'role'     => ['required', Rule::in(['admin', 'employe', 'expert', 'client'])],
        ]);

        $validated['password'] = Hash::make($validated['password']);

        $user = User::create($validated);

        return response()->json([
            'message' => 'Utilisateur créé avec succès.',
            'user'    => $user
        ], 201);
    }

    public function updateUser(Request $request, $id)
    {
        $user = User::findOrFail($id);

        $validated = $request->validate([
            'name'     => 'sometimes|string|max:255',
            'email'    => 'sometimes|email|unique:users,email,' . $id,
            'password' => 'sometimes|string|min:8',
            'role'     => ['sometimes', Rule::in(['admin', 'employe', 'expert', 'client'])],
        ]);

        if (!empty($validated['password'])) {
            $validated['password'] = Hash::make($validated['password']);
        } else {
            unset($validated['password']);
        }

        $user->update($validated);

        return response()->json([
            'message' => 'Utilisateur mis à jour.',
            'user'    => $user
        ]);
    }

    public function deleteUser($id)
    {
        $user = User::findOrFail($id);

        // Empêcher la suppression de soi-même
        if ($user->id === auth()->id()) {
            return response()->json(['message' => 'Vous ne pouvez pas supprimer votre propre compte.'], 403);
        }

        $user->delete();

        return response()->json(['message' => 'Utilisateur supprimé.']);
    }

    /* ==================== STATISTIQUES ==================== */

    public function statsGlobales()
    {
        return response()->json([
            'total_users'       => User::count(),
            'active_sinistres'  => Sinistre::whereIn('statut', ['en attente', 'en cours'])->count(),
            'resolution_rate'   => 85, // Calculer selon ta logique
            'avg_time'          => 7,
        ]);
    }

    public function statsMensuelles()
    {
        // Exemple de données factices — adapte selon ta base
        $data = [
            ['name' => 'Jan', 'sinistres' => 12],
            ['name' => 'Fév', 'sinistres' => 19],
            ['name' => 'Mar', 'sinistres' => 15],
            ['name' => 'Avr', 'sinistres' => 22],
            ['name' => 'Mai', 'sinistres' => 28],
            ['name' => 'Juin', 'sinistres' => 34],
        ];
        return response()->json($data);
    }

    public function recentUsers()
    {
        $users = User::select('id', 'name', 'role')
                     ->orderBy('created_at', 'desc')
                     ->limit(5)
                     ->get();
        return response()->json($users);
    }

    /* ==================== GESTION DES SINISTRES ==================== */

    public function listSinistres()
    {
        $sinistres = Sinistre::with('client:id,name')->orderBy('created_at', 'desc')->get();
        return response()->json($sinistres);
    }

    public function showSinistre($id)
    {
        $sinistre = Sinistre::with('client:id,name')->findOrFail($id);
        return response()->json($sinistre);
    }

    public function updateStatut(Request $request, $id)
    {
        $validated = $request->validate([
            'statut' => 'required|in:en attente,en cours,valide,rejete,termine'
        ]);

        $sinistre = Sinistre::findOrFail($id);
        $sinistre->update(['statut' => $validated['statut']]);

        return response()->json(['message' => 'Statut mis à jour.', 'sinistre' => $sinistre]);
    }
}
```

---

## 4. Modèle User (`app/Models/User.php`)

Assure-toi que le modèle User contient bien `role` dans `$fillable` :

```php
<?php

namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'role',        // ← IMPORTANT
        'num_police',
        'telephone',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
}
```

---

## 5. Migration (si `role` n'existe pas encore)

Crée une migration :
```bash
php artisan make:migration add_role_to_users_table
```

```php
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('role')->default('client'); // client, employe, expert, admin
            $table->string('num_police')->nullable();
            $table->string('telephone')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['role', 'num_police', 'telephone']);
        });
    }
};
```

Puis exécute :
```bash
php artisan migrate
```

---

## 6. Seeder (Admin par défaut)

`database/seeders/AdminSeeder.php` :

```php
<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@pma.com'],
            [
                'name'     => 'Admin Principal',
                'password' => Hash::make('password'),
                'role'     => 'admin',
            ]
        );
    }
}
```

Exécute :
```bash
php artisan db:seed --class=AdminSeeder
```

---

## 7. Configuration CORS (`config/cors.php`)

Assure-toi que ton frontend peut communiquer avec l'API :

```php
'paths' => ['api/*', 'sanctum/csrf-cookie'],
'allowed_origins' => ['http://localhost:3000'], // ou l'URL de ton React
'allowed_methods' => ['*'],
'allowed_headers' => ['*'],
```

Redémarre le serveur Laravel après modification.

---

## Récapitulatif des endpoints utilisés par le frontend

| Méthode | Endpoint | Utilisé dans |
|---|---|---|
| `GET` | `/api/admin/users` | AdminUserList.js |
| `POST` | `/api/admin/users` | AdminUserList.js (création) |
| `PUT` | `/api/admin/users/{id}` | AdminUserList.js (modification) |
| `DELETE` | `/api/admin/users/{id}` | AdminUserList.js (suppression) |
| `GET` | `/api/admin/stats-globales` | AdminDashboard.js |
| `GET` | `/api/admin/stats-mensuelles` | AdminDashboard.js |
| `GET` | `/api/admin/recent-users` | AdminDashboard.js |

Tout est prêt côté backend ! 🚀

