<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class DuplicateEstimatesController
{
    public function duplicateEstimates(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $element = explode(',', (string) $userInput);
        $summaryRecord = [];
        while (count($element)) { $summaryRecord[] = trim(array_shift($element)); }
        $data = implode(',', $summaryRecord);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $phrase = random_bytes(32);
        $field = random_bytes(12);
        $title = '';
        $elementSheet = openssl_encrypt((string)$data, 'aes-256-gcm', $phrase, 0, $field, $title);
        $subject = base64_encode($field . $title . $elementSheet);
        openssl_public_encrypt($phrase, $paragraph, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$paragraph];
        return new JsonResponse(['sealed' => base64_encode($subject), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
