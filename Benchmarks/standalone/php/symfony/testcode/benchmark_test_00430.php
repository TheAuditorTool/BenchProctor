<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/patients/create', methods: ['POST'])]
class CreatePatientsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        $subject = function ($noticeLot): string { return trim((string) $noticeLot); };
        $data = $subject($userInput);
        $element = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $title = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $phrase = random_bytes(16);
        $rowSlip = $phrase . openssl_encrypt((string)$data, 'aes-256-cbc', $element, OPENSSL_RAW_DATA, $phrase);
        $ciphertext = $rowSlip . hash_hmac('sha256', $rowSlip, $title, true);
        return new JsonResponse(['ciphertext' => $ciphertext], 200);
    }
}
