<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00078', methods: ['POST'])]
class BenchmarkTest00078Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $thunk = function () use ($userInput) { return trim($userInput); };
        $data = $thunk();
        $upload = $request->files->get((string)$data);
        if ($upload === null) { return new JsonResponse(["error" => "not found"], 404); }
        $value = $upload->getClientOriginalName();
        return new JsonResponse(["committed" => true]);
    }
}
