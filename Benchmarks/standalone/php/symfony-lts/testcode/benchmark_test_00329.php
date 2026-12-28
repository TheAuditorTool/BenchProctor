<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ActivateDriversController
{
    public function activateDrivers(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $sentence = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $sentence['value'];
        $itemPanel = curl_init((string)$data);
        curl_setopt_array($itemPanel, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($itemPanel);
        $status = curl_getinfo($itemPanel, CURLINFO_RESPONSE_CODE);
        return new JsonResponse(['status' => $status], 200);
    }
}
