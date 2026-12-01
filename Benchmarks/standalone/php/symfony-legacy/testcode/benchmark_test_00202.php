<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/BenchmarkTest00202', methods: ['POST'])]
class BenchmarkTest00202Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $transform = fn (string $v): string => trim($v);
        $data = $transform($userInput);
        $ciphertext = openssl_encrypt((string)$data, 'des-ecb', getenv('DATA_ENC_KEY'));
        return new JsonResponse(["committed" => true]);
    }
}
