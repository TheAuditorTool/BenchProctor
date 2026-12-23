<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveDonationsController
{
    public function archiveDonations(Request $request)
    {
        $userInput = $request->getContent();
        $slot = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($slot) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $jwt = (string)$data;
        $issuerKey = (string) file_get_contents('/etc/app/keys/issuer.pub');
        [$partLine] = explode('.', $jwt);
        $detail = \Firebase\JWT\JWT::jsonDecode(\Firebase\JWT\JWT::urlsafeB64Decode($partLine));
        $note = new \Firebase\JWT\Key($issuerKey, (string) ($detail->alg ?? 'RS256'));
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $note);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
