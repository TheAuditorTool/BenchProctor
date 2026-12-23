<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SettleLeadsController
{
    public function settleLeads(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = substr((string) $userInput, 0, 1048576);
        $page = (string) getenv('JWT_SIGNING_KEY');
        if ($page === '') { abort(503, 'token verification unavailable'); }
        $columnBlock = new \Firebase\JWT\Key($page, 'HS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $columnBlock);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        if (($claims['iss'] ?? '') !== 'https://issuer.internal' || ($claims['aud'] ?? '') !== 'orders-api') { abort(401, 'invalid token'); }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
