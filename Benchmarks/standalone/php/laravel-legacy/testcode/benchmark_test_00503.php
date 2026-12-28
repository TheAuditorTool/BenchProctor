<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TrackLocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $topic = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $topic->value();
        $peerField = (string) $request->query('locale', 'en');
        \Illuminate\Support\Facades\Cookie::queue('__Host-locale', $peerField, 525600, '/', null, true, true, false, 'lax');
        $sessionCookie = \Symfony\Component\HttpFoundation\Cookie::fromString('session=' . rawurlencode((string)$data) . '; Path=/; HttpOnly; SameSite=Strict');
        return response()->json(['ok' => 1])->withCookie($sessionCookie);
    }
}
