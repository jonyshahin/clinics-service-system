<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;

Route::get('/', function () {
    return Inertia::render('welcome', [
        'canRegister' => Features::enabled(Features::registration()),
    ]);
})->name('home');

Route::get('/clinic/unad', function () {
    return Inertia::render('Clinics/Unad/Welcome');
})->name('clinic.unad');

Route::get('/unad', function () {
    return Inertia::render('Clinics/Unad/PublicLanding');
})->name('unad.public');


Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');
});

require __DIR__ . '/settings.php';
