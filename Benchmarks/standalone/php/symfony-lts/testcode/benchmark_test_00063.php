<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00063', methods: ['POST'])]
class BenchmarkTest00063Controller
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = str_replace("\0", '', $userInput);
        $quotedArg = escapeshellarg((string)$data);
        system('gzip -f /var/app/reports/' . (string)$quotedArg);
        return new JsonResponse(["committed" => true]);
    }
}
