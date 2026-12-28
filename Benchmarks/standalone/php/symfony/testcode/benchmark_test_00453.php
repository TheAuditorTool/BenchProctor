<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/units/lock', methods: ['POST'])]
class LockUnitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $row = explode(',', $userInput);
        $data = implode(' ', $row);
        $rows = (int) $data;
        $slots = new \SplFixedArray((int) ($rows * 8));
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
