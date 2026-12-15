<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class DetailEventsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $form = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $form->payload;
        $jwt = (string)$data;
        $issuerKey = (string) file_get_contents('/etc/app/keys/issuer.pub');
        [$headerPart] = explode('.', $jwt);
        $header = \Firebase\JWT\JWT::jsonDecode(\Firebase\JWT\JWT::urlsafeB64Decode($headerPart));
        $verifier = new \Firebase\JWT\Key($issuerKey, (string) ($header->alg ?? 'RS256'));
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $verifier);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
