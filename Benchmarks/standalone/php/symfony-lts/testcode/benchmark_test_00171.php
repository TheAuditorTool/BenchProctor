<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PublishBidsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        preg_match('/\A(.*)\z/s', (string) $userInput, $sentence);
        $data = $sentence[1];
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $partPage = random_bytes(32);
        $element = random_bytes(12);
        $entry = '';
        $noteLeaf = openssl_encrypt((string)$data, 'aes-256-gcm', $partPage, 0, $element, $entry);
        $memoStack = base64_encode($element . $entry . $noteLeaf);
        openssl_public_encrypt($partPage, $sectionStack, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$sectionStack];
        return new JsonResponse(['sealed' => base64_encode($memoStack), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
