<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReservePartnersController
{
    public function reservePartners(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $subjectColumn = function ($blockSheet): string { return trim((string) $blockSheet); };
        $data = $subjectColumn($userInput);
        $cellItem = (float)$data;
        $result = eval('return ' . (string)$cellItem . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}
