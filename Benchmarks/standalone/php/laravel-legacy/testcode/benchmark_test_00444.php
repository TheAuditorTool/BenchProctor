<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SummarizeEventsController
{
    public function summarizeEvents(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = (!empty($userInput)) ? $userInput : '';
        $verifier = [];
        foreach (glob('/etc/app/keys/*.key') ?: [] as $keyFile) { $verifier[basename($keyFile, '.key')] = new \Firebase\JWT\Key(trim((string) file_get_contents($keyFile)), 'HS256'); }
        if ($verifier === []) { abort(503, 'token verification unavailable'); }
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $verifier);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
