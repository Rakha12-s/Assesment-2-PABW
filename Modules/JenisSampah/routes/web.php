<?php

use Illuminate\Support\Facades\Route;
use Modules\JenisSampah\Http\Controllers\JenisSampahController;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::resource('jenissampahs', JenisSampahController::class)->names('jenissampah');
});
