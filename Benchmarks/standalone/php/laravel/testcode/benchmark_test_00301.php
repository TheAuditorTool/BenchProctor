<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ExtendBranchesController
{
    public function extendBranches(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $parts = [];
        foreach (explode(',', (string) $userInput) as $phraseRecord) { $parts[] = trim($phraseRecord); }
        $data = implode(',', $parts);
        $sentenceField = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $postingRecord = curl_init((string)$sentenceField);
        curl_setopt_array($postingRecord, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($postingRecord);
        $status = curl_getinfo($postingRecord, CURLINFO_RESPONSE_CODE);
        return response()->json(['status' => $status], 200);
    }
}
