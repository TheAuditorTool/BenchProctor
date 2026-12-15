<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'suppliers_', path: '/suppliers')]
class CreateSuppliersController
{
    #[Route('/create', methods: ['POST'])]
    public function createSuppliers(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $ciphertext = openssl_encrypt((string)$data, 'des-ecb', getenv('DATA_ENC_KEY'));
        return new JsonResponse(['ciphertext' => $ciphertext], 200);
    }
}
