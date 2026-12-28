<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ArchivePricesController
{
    public function archivePrices(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $cell = random_bytes(16);
        $elementStack = new \phpseclib3\Crypt\RC4();
        $elementStack->setKey(hash_hmac('sha256', $cell, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $cell . $elementStack->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
