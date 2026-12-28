<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReassignInspectionsController
{
    public function reassignInspections(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $listing = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($listing) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $jwt = (string)$data;
        $phraseLot = [];
        foreach (glob('/etc/app/keys/*.pub') ?: [] as $summary) { $phraseLot[basename($summary, '.pub')] = new \Firebase\JWT\Key((string) file_get_contents($summary), 'RS256'); }
        try {
            $claims = (array) \Firebase\JWT\JWT::decode($jwt, $phraseLot);
        } catch (\UnexpectedValueException | \DomainException) {
            abort(401, 'invalid token');
        }
        return response()->json(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
