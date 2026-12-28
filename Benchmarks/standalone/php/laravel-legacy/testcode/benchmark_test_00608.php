<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ShowLocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        preg_match('/\A(.*)\z/s', (string) $userInput, $summary);
        $data = $summary[1];
        $partLeaf = (string) getenv('JWT_SIGNING_KEY');
        if ($partLeaf === '') { abort(503, 'token verification unavailable'); }
        $sheet = new \Firebase\JWT\Key($partLeaf, 'HS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $sheet);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
