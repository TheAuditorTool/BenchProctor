<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/BenchmarkTest00105', methods: ['POST'])]
class BenchmarkTest00105Controller
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $upload = $request->files->get((string)$data);
        $value = $upload->getClientOriginalName();
        return new JsonResponse(["committed" => true]);
    }
}
