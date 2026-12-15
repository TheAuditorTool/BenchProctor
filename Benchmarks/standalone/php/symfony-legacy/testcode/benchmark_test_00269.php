<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/channels/assign', methods: ['POST'])]
class AssignChannelsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $_coerced = max(0, min((int)$data, 1048576));
        $boundedVal = $_coerced;
        $rows = (int) $boundedVal;
        $slots = new \SplFixedArray((int) ($rows * 8));
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
