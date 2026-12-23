<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class HoldEstimatesController
{
    public function holdEstimates(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $column = preg_split('/\s+/', $userInput);
        $data = implode(' ', $column);
        $peerField = (string) $request->query('label', 'standard');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        session(['last_label' => $peerProcessed]);
        $clauseLot = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $tile = new \GuzzleHttp\Client(['base_uri' => (string)$clauseLot, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $tile->get('v1/status')->getStatusCode();
        return response()->json(['status' => $status], 200);
    }
}
