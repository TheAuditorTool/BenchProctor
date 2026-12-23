<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CancelAllocationsController
{
    public function cancelAllocations(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $noticeLot = [];
        $noticeLot[] = (string) $userInput;
        $data = implode('', $noticeLot);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $topic = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $paragraph, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $topic);
        return new JsonResponse(['sealed' => base64_encode($paragraph), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
