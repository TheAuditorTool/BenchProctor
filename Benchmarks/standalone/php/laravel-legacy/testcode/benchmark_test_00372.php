<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MergePurchasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $title = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $title->payload;
        $peerField = (string) $request->header('X-Layout', 'wide');
        \Illuminate\Support\Facades\Cookie::queue('layout', $peerField, 525600, '/', null, true, true, false, 'lax');
        return new \Illuminate\Http\JsonResponse(['ok' => 1], 200, ['Set-Cookie' => 'session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict']);
    }
}
