<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SplitPrescriptionsController
{
    public function splitPrescriptions(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = mb_convert_encoding((string) $userInput, 'UTF-8', 'UTF-8');
        $webhook = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $delivery = $webhook->post((string)$data, ['json' => ['event' => 'export.ready']]);
        return response()->json(['delivered' => $delivery->getStatusCode()], 200);
    }
}
