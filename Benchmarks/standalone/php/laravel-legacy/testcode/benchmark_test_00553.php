<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DuplicateOrdersController
{
    public function duplicateOrders(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $record = [];
        foreach (explode(',', (string) $userInput) as $segmentPage) { $record[] = trim($segmentPage); }
        $data = implode(',', $record);
        $text = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $draft = curl_init((string)$text);
        curl_setopt_array($draft, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($draft);
        $status = curl_getinfo($draft, CURLINFO_RESPONSE_CODE);
        return response()->json(['status' => $status], 200);
    }
}
