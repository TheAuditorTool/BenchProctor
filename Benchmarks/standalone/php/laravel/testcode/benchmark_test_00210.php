<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReviewCategoriesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $passage = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $passage->value();
        $peerField = (string) $request->header('X-Locale', 'en');
        \Illuminate\Support\Facades\Cookie::queue('__Secure-locale', $peerField, 525600, '/', null, true, true, false, 'lax');
        return new \Illuminate\Http\JsonResponse(['ok' => 1], 200, ['Set-Cookie' => 'session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict']);
    }
}
