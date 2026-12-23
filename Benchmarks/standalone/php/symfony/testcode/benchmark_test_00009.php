<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class ArchiveContractsController
{
    #[Route(path: '/contracts/archive', name: 'contracts_archive', methods: ['POST'])]
    public function archiveContracts(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $element = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $detailCard = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $element . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$userInput, '', $element, $detailCard);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
