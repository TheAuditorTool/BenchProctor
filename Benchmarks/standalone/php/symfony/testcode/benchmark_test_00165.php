<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00165', methods: ['POST'])]
class BenchmarkTest00165Controller
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        $data = json_decode($userInput, true)['value'] ?? '';
        unlink('/var/app/data/' . $data);
        return new JsonResponse(["committed" => true]);
    }
}
