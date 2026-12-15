<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/guests/plan', methods: ['POST'])]
class PlanGuestsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = str_replace("\0", '', $userInput);
        unserialize($data);
        return new JsonResponse(["committed" => true]);
    }
}
