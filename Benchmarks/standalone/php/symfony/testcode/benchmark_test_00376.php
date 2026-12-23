<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/patients/reassign', methods: ['POST'])]
class ReassignPatientsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($field) => $field !== null))[0];
        $pageColumn = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $element = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $title = random_bytes(16);
        $paragraph = $title . openssl_encrypt((string)$data, 'aes-256-cbc', $pageColumn, OPENSSL_RAW_DATA, $title);
        $ciphertext = $paragraph . hash_hmac('sha256', $paragraph, $element, true);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
