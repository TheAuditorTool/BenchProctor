<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route('/customers/notify', methods: ['POST'])]
class NotifyCustomersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $records = (int) $data;
        $frameBytes = (float) $records * 16;
        if (abs($frameBytes) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", (int) $frameBytes);
        return new JsonResponse(['frame_bytes' => strlen($frame)], 200);
    }
}
