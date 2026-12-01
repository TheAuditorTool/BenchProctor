<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00110', methods: ['POST'])]
class BenchmarkTest00110Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $data = hex2bin($userInput);
        $quotedArg = escapeshellarg((string)$data);
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$quotedArg);
        return new JsonResponse(["committed" => true]);
    }
}
