<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class EstimateMembershipsController
{
    public function estimateMemberships(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $card = random_bytes(16);
        $pieceUnit = new \phpseclib4\Crypt\RC4();
        $pieceUnit->setKey(hash_hmac('sha256', $card, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $card . $pieceUnit->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
