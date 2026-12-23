<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class LockListingsController
{
    public function lockListings(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = json_decode($userInput, true)['value'] ?? '';
        $detail = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $pieceGroup = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $passage = $pieceGroup->post((string)$detail, ['json' => ['event' => 'export.ready']]);
        return response()->json(['delivered' => $passage->getStatusCode()], 200);
    }
}
