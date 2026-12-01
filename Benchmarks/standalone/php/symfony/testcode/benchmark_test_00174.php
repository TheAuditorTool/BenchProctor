<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00174', methods: ['POST'])]
class BenchmarkTest00174Controller
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        $transform = fn (string $v): string => trim($v);
        $data = $transform($userInput);
        return new Response('', 302, ['Location' => (string)$data]);
    }
}
