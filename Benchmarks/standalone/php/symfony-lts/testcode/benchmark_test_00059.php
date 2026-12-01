<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00059', methods: ['POST'])]
class BenchmarkTest00059Controller
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = vsprintf('%1$s', [$userInput]);
        file_get_contents((string)$data, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return new JsonResponse(["committed" => true]);
    }
}
