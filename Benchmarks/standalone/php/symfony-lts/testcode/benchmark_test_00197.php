<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class PriceTermsController
{
    public function priceTerms(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $note = [];
        $note[] = (string) $userInput;
        $data = implode('', $note);
        $memoRow = random_bytes(SODIUM_CRYPTO_AEAD_XCHACHA20POLY1305_IETF_NPUBBYTES);
        $sample = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $ciphertext = $memoRow . sodium_crypto_aead_xchacha20poly1305_ietf_encrypt((string)$data, '', $memoRow, $sample);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
