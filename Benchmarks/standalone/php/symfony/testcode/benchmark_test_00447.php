<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class TallyCampaignsController
{
    public function tallyCampaigns(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $element = explode(',', $userInput);
        $data = implode(' ', $element);
        $peerField = (string) $request->query->get('unit', 'metric');
        $cellBlock = Validation::createValidator()->validate($peerField, [new Assert\Regex(pattern: '#^[a-zA-Z0-9 _.%\\-]+$#D')]);
        if (count($cellBlock) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        error_log('action=' . (string)$data . PHP_EOL, 3, '/var/log/app/actions.log');
        return new JsonResponse(["unit" => $peerField, "committed" => true]);
    }
}
