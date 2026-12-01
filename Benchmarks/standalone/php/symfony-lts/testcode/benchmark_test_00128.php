<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00128', methods: ['POST'])]
class BenchmarkTest00128Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = (!empty($userInput)) ? $userInput : '';
        $quotedArg = escapeshellarg((string)$data);
        system('gzip -f /var/app/reports/' . (string)$quotedArg);
        return new JsonResponse(["committed" => true]);
    }
}
