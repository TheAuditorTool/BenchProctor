<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00139', methods: ['POST'])]
class BenchmarkTest00139Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $transform = fn (string $v): string => trim($v);
        $data = $transform($userInput);
        file_get_contents((string)$data, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return new JsonResponse(["committed" => true]);
    }
}
