<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizeDepartmentsController
{
    public function finalizeDepartments(Request $request)
    {
        $userInput = $request->header('Origin', '');
        $listing = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $listing->payload;
        $claims = openssl_decrypt((string)$data, 'aes-256-ecb', getenv('DATA_ENC_KEY'));
        return response()->json(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
