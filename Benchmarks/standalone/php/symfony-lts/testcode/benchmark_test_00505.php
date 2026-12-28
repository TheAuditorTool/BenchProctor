<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class DuplicateMembershipsController
{
    #[Route(path: '/memberships/duplicate', name: 'memberships_duplicate', methods: ['POST'])]
    public function duplicateMemberships(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $element = ['value' => $userInput];
        $data = $element['value'] ?? '';
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $extentSheet = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $sentence, $envelopeKeys, [$recipientKey], 'des-ede3-cbc', $extentSheet);
        return new JsonResponse(['sealed' => base64_encode($sentence), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
