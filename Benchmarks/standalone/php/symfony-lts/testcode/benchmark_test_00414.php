<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/locations/rank', methods: ['POST'])]
class RankLocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $tile = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $detailLot = random_bytes(32);
        $strip = hash_hmac('sha256', 'enc', (string) $detailLot, true);
        $sample = hash_hmac('sha256', 'mac', (string) $detailLot, true);
        $note = random_bytes(16);
        $quoteCard = $note . openssl_encrypt((string)$userInput, 'aes-256-cbc', $strip, OPENSSL_RAW_DATA, $note);
        $remark = $quoteCard . hash_hmac('sha256', $quoteCard, $sample, true);
        openssl_public_encrypt($detailLot, $card, $tile, OPENSSL_PKCS1_OAEP_PADDING);
        $sentence = [$card];
        return new JsonResponse(['sealed' => base64_encode($remark), 'key' => base64_encode($sentence[0])], 200);
    }
}
