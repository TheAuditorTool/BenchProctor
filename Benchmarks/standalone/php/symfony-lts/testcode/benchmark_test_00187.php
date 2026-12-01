<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00187', methods: ['POST'])]
class BenchmarkTest00187Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        [$data] = [$userInput, 'http'];
        if (!in_array((string)$data, ['config.json', 'index.html', 'readme.md'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $checkedPath = (string)$data;
        $content = file_get_contents($checkedPath);
        return new JsonResponse(["committed" => true]);
    }
}
