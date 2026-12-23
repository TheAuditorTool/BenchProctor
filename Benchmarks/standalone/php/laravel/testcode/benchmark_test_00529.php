<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ExtendSurveysController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($memo) => $memo !== null))[0];
        $blockLeaf = curl_init((string)$data);
        curl_setopt_array($blockLeaf, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($blockLeaf);
        $status = curl_getinfo($blockLeaf, CURLINFO_RESPONSE_CODE);
        return response()->json(['status' => $status], 200);
    }
}
