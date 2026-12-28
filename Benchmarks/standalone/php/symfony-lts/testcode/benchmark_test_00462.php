<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PauseBidsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $sentence = random_bytes(12);
        $textSheet = '';
        $quoteCard = openssl_encrypt((string)$data, 'aes-256-gcm', getenv('DATA_ENC_KEY'), 0, $sentence, $textSheet);
        $ciphertext = base64_encode($sentence . $textSheet . $quoteCard);
        return new JsonResponse(['ciphertext' => $ciphertext], 200);
    }
}
