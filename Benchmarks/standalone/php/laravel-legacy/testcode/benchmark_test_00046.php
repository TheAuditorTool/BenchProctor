<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RankTermsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        $data = "{$userInput}";
        $jwt = (string)$data;
        $fragment = (string) file_get_contents('/etc/app/keys/issuer.pub');
        [$sheetStrip] = explode('.', $jwt);
        $remark = \Firebase\JWT\JWT::jsonDecode(\Firebase\JWT\JWT::urlsafeB64Decode($sheetStrip));
        $piece = new \Firebase\JWT\Key($fragment, (string) ($remark->alg ?? 'RS256'));
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $piece);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
