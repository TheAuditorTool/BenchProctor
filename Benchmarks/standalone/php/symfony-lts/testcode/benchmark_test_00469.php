<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'registrations_', path: '/registrations')]
class PublishRegistrationsController
{
    #[Route('/publish', methods: ['POST'])]
    public function publishRegistrations(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $tile = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $segmentColumn = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$userInput, $strip, $remark, [$tile], 'des-ede3-cbc', $segmentColumn);
        return new JsonResponse(['sealed' => base64_encode($strip), 'key' => base64_encode($remark[0])], 200);
    }
}
