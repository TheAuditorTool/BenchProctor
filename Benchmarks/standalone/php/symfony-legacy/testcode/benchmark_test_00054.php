<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class RestoreTimesheetsController
{
    public function restoreTimesheets(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = (!empty($userInput)) ? $userInput : '';
        $note = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $draftSlip = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $memo, $paragraph, [$note], 'des-ede3-cbc', $draftSlip);
        return new JsonResponse(['sealed' => base64_encode($memo), 'key' => base64_encode($paragraph[0])], 200);
    }
}
