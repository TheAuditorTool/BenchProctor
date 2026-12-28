<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'receipts_', path: '/receipts')]
class AssignReceiptsController
{
    #[Route('/assign', methods: ['POST'])]
    public function assignReceipts(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $strip = [];
        foreach (explode(',', (string) $userInput) as $partSheet) { $strip[] = trim($partSheet); }
        $data = implode(',', $strip);
        $notice = random_bytes(SODIUM_CRYPTO_AEAD_XCHACHA20POLY1305_IETF_NPUBBYTES);
        $fragment = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $notice . sodium_crypto_aead_xchacha20poly1305_ietf_encrypt((string)$data, '', $notice, $fragment);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
