<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route('/lots/resume', methods: ['POST'])]
class ResumeLotsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = sprintf('%s', $userInput);
        $tile = curl_init((string)$data);
        curl_setopt_array($tile, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($tile);
        $sampleTile = curl_getinfo($tile, CURLINFO_RESPONSE_CODE);
        return new JsonResponse(['status' => $sampleTile], 200);
    }
}
