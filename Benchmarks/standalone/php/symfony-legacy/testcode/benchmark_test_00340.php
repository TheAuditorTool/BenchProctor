<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class MergeOrdersController
{
    public function mergeOrders(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $paragraph = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $itemPiece = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $note, $cell, [$paragraph], 'des-ede3-cbc', $itemPiece);
        return new JsonResponse(['sealed' => base64_encode($note), 'key' => base64_encode($cell[0])], 200);
    }
}
