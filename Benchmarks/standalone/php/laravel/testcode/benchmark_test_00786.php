<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PauseBadgesController
{
    public function pauseBadges(Request $request)
    {
        $userInput = $request->getContent();
        $paragraph = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($paragraph) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $jwt = (string)$data;
        $issuerKey = (string) file_get_contents('/etc/app/keys/issuer.pub');
        $excerptField = new \Firebase\JWT\Key($issuerKey, 'RS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $excerptField);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        if (($claims['iss'] ?? '') !== 'https://issuer.internal' || ($claims['aud'] ?? '') !== 'orders-api') { abort(401, 'invalid token'); }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
