<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00167', methods: ['POST'])]
class BenchmarkTest00167Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $data = vsprintf('%1$s', [$userInput]);
        $digest = md5((string)$data);
        return new JsonResponse(["committed" => true]);
    }
}
