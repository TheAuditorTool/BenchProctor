<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MergeListingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        preg_match('/\A(.*)\z/s', (string) $userInput, $heading);
        $data = $heading[1];
        $jwt = (string)$data;
        $chunkExtent = [];
        foreach (glob('/etc/app/keys/*.pub') ?: [] as $topic) { $chunkExtent[basename($topic, '.pub')] = new \Firebase\JWT\Key((string) file_get_contents($topic), 'RS256'); }
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $chunkExtent);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
