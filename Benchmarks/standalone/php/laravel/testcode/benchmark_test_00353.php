<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class FinalizeBenefitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = json_decode($userInput, true)['value'] ?? '';
        $block = (string) getenv('JWT_SIGNING_KEY');
        if ($block === '') { abort(503, 'token verification unavailable'); }
        $textItem = new \Firebase\JWT\Key($block, 'HS256');
        try {
            $claims = (array) \Firebase\JWT\JWT::decode((string)$data, $textItem);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
