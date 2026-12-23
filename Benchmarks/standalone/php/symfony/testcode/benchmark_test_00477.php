<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class ScheduleRewardsController
{
    public function scheduleRewards(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $cell = [];
        $cell[] = (string) $userInput;
        $data = implode('', $cell);
        $draftStack = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $field = curl_init((string)$draftStack);
        curl_setopt_array($field, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($field);
        $status = curl_getinfo($field, CURLINFO_RESPONSE_CODE);
        return new JsonResponse(['status' => $status], 200);
    }
}
