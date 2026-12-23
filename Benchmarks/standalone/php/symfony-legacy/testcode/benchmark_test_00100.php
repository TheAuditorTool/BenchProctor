<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'grants_', path: '/grants')]
class ApproveGrantsController
{
    #[Route('/approve', methods: ['POST'])]
    public function approveGrants(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        [$data] = explode("\0", (string) $userInput, 2);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $extent = random_bytes(32);
        $partSheet = random_bytes(12);
        $page = '';
        $notice = openssl_encrypt((string)$data, 'aes-256-gcm', $extent, 0, $partSheet, $page);
        $record = base64_encode($partSheet . $page . $notice);
        openssl_public_encrypt($extent, $blockRecord, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$blockRecord];
        return new JsonResponse(['sealed' => base64_encode($record), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
