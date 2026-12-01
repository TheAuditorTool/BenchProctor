<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/BenchmarkTest00046', methods: ['POST'])]
class BenchmarkTest00046Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $upload = $request->files->get((string)$data);
        if ($upload === null) { return new JsonResponse(["error" => "not found"], 404); }
        $value = $upload->getClientOriginalName();
        return new JsonResponse(["committed" => true]);
    }
}
