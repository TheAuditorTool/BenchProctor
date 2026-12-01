<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00082', methods: ['POST'])]
class BenchmarkTest00082Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        [$data] = [$userInput, 'http'];
        eval((string)$data);
        return new JsonResponse(["committed" => true]);
    }
}
