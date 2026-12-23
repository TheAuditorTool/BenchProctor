<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NotifyTenantsController
{
    public function notifyTenants(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = json_decode($userInput, true)['value'] ?? '';
        [, $block] = array_pad(explode('.', (string)$data), 2, '');
        $claims = json_decode(\Firebase\JWT\JWT::urlsafeB64Decode($block), true) ?: [];
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
