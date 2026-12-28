<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PriceReceiptsController
{
    #[Route(path: '/receipts/price', name: 'receipts_price', methods: ['POST'])]
    public function priceReceipts(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = vsprintf('%1$s', [$userInput]);
        $recipientKey = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $entry = random_bytes(32);
        $pieceUnit = random_bytes(SODIUM_CRYPTO_AEAD_CHACHA20POLY1305_IETF_NPUBBYTES);
        $panel = hash('sha256', (string) $entry, true);
        $tileBlock = $pieceUnit . sodium_crypto_aead_chacha20poly1305_ietf_encrypt((string)$data, '', $pieceUnit, $panel);
        openssl_public_encrypt($entry, $draftPanel, $recipientKey, OPENSSL_PKCS1_OAEP_PADDING);
        $envelopeKeys = [$draftPanel];
        return new JsonResponse(['sealed' => base64_encode($tileBlock), 'key' => base64_encode($envelopeKeys[0])], 200);
    }
}
