<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ArchiveSegmentsController
{
    public function archiveSegments(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = substr((string) $userInput, 0, 1048576);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $outline = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $postingStrip, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $outline);
        return new JsonResponse(['sealed' => base64_encode($postingStrip), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
