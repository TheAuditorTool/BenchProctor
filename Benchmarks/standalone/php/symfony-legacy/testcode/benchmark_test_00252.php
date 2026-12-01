<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/BenchmarkTest00252', methods: ['POST'])]
class BenchmarkTest00252Controller
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        [$data] = [$userInput, 'http'];
        $digest = sha1((string)$data);
        return new JsonResponse(["committed" => true]);
    }
}
