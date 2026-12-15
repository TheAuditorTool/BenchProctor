<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeStoresController
{
    public function prioritizeStores(Request $request)
    {
        $userInput = $request->header('Host', '');
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        return new \Illuminate\Http\JsonResponse(['ok' => 1], 200, ['Set-Cookie' => 'session=' . rawurlencode((string)$data) . '; Path=/; HttpOnly; SameSite=Strict']);
    }
}
