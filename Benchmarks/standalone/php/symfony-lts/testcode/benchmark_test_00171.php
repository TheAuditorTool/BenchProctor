<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00171', methods: ['POST'])]
class BenchmarkTest00171Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        unserialize($userInput);
        return new JsonResponse(["committed" => true]);
    }
}
