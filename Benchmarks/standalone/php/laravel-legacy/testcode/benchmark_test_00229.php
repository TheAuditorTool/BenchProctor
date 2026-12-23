<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailTenantsController
{
    public function detailTenants(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        $entry = explode(',', (string) $userInput);
        $quotePage = [];
        while (count($entry)) { $quotePage[] = trim(array_shift($entry)); }
        $data = implode(',', $quotePage);
        $peerField = (string) $request->query('theme', 'light');
        \Illuminate\Support\Facades\Cookie::queue('__Secure-theme', $peerField, 525600, '/', null, true, true, false, 'lax');
        return new \Illuminate\Http\JsonResponse(['ok' => 1], 200, ['Set-Cookie' => '__Secure-session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict']);
    }
}
