<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00197', methods: ['POST'])]
class BenchmarkTest00197Controller
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        [$data] = [$userInput, 'http'];
        $upload = $request->files->get((string)$data);
        $value = $upload->getClientOriginalName();
        return new JsonResponse(["committed" => true]);
    }
}
