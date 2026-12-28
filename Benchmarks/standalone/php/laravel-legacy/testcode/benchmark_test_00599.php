<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PricePayoutsController
{
    public function pricePayouts(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $subject = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($subject) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $jwt = (string)$data;
        $itemLine = (string) file_get_contents('/etc/app/keys/issuer.pub');
        [$summary] = explode('.', $jwt);
        $listing = \Firebase\JWT\JWT::jsonDecode(\Firebase\JWT\JWT::urlsafeB64Decode($summary));
        $page = new \Firebase\JWT\Key($itemLine, (string) ($listing->alg ?? 'RS256'));
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $page);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
