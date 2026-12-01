<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00240', methods: ['POST'])]
class BenchmarkTest00240Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $_coerced = max(0, min((int)$userInput, 1048576));
        $boundedVal = $_coerced;
        $requested = (int) $boundedVal;
        $allocated = (int) ($requested + 1);
        return new JsonResponse(['allocated' => $allocated], 200);
    }
}
