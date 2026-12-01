<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00208', methods: ['POST'])]
class BenchmarkTest00208Controller
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        [$data] = [$userInput, 'http'];
        $digest = sha1((string)$data);
        return new JsonResponse(["committed" => true]);
    }
}
