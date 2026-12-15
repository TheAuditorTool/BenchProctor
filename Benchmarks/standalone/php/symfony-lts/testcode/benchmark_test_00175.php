<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class BatchShiftsController
{
    #[Route(path: '/shifts/batch', name: 'shifts_batch', methods: ['POST'])]
    public function batchShifts(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $hasher = new \phpseclib4\Crypt\Hash('sha3-256');
        $digest = bin2hex($hasher->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
