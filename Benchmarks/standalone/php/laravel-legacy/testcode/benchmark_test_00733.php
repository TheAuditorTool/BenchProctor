<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UnlockExpensesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        $data = "{$userInput}";
        $jwt = (string)$data;
        $remark = [];
        foreach (glob('/etc/app/keys/*.pub') ?: [] as $fragmentLeaf) { $remark[basename($fragmentLeaf, '.pub')] = new \Firebase\JWT\Key((string) file_get_contents($fragmentLeaf), 'RS256'); }
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $remark);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
