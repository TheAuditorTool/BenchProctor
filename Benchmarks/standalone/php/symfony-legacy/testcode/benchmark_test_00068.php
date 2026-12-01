<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/BenchmarkTest00068', methods: ['POST'])]
class BenchmarkTest00068Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $thunk = function () use ($userInput) { return trim($userInput); };
        $data = $thunk();
        shell_exec('bash -c "grep -r -- ' . $data . ' /var/app/logs"');
        return new JsonResponse(["committed" => true]);
    }
}
