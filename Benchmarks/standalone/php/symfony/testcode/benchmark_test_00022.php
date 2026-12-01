<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00022', methods: ['POST'])]
class BenchmarkTest00022Controller
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $quotedArg = escapeshellarg((string)$data);
        system('gzip -f /var/app/reports/' . (string)$quotedArg);
        return new JsonResponse(["committed" => true]);
    }
}
