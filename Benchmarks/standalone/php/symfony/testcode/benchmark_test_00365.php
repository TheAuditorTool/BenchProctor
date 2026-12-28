<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReassignChannelsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        ['value' => $data] = ['value' => $userInput];
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $quote = random_bytes(32);
        $portionRow = random_bytes(12);
        $textPage = '';
        $detailLine = openssl_encrypt((string)$data, 'aes-256-gcm', $quote, 0, $portionRow, $textPage);
        $paragraphRow = base64_encode($portionRow . $textPage . $detailLine);
        openssl_public_encrypt($quote, $panelBlock, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$panelBlock];
        return new JsonResponse(['sealed' => base64_encode($paragraphRow), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
