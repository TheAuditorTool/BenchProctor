<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00152', methods: ['POST'])]
class BenchmarkTest00152Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        system('gzip -f /var/app/reports/' . (string)$userInput);
        return new JsonResponse(["committed" => true]);
    }
}
