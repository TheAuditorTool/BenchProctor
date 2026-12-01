<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00032', methods: ['POST'])]
class BenchmarkTest00032Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $upload = $request->files->get((string)$data);
        $value = $upload->getClientOriginalName();
        return new JsonResponse(["committed" => true]);
    }
}
