<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class RateTrainingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $strip = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $noticeExtent = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $card = random_bytes(16);
        $remark = $card . openssl_encrypt((string)$data, 'aes-256-cbc', $strip, OPENSSL_RAW_DATA, $card);
        $ciphertext = $remark . hash_hmac('sha256', $remark, $noticeExtent, true);
        return new JsonResponse(['ciphertext' => $ciphertext], 200);
    }
}
