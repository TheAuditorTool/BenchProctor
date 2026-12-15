<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MergeReceiptsController
{
    public function mergeReceipts(Request $request)
    {
        $userInput = $request->json('payload', '');
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $jwt = (string)$data;
        $verifier = [];
        foreach (glob('/etc/app/keys/*.pub') ?: [] as $keyFile) { $verifier[basename($keyFile, '.pub')] = new \Firebase\JWT\Key((string) file_get_contents($keyFile), 'RS256'); }
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $verifier);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
