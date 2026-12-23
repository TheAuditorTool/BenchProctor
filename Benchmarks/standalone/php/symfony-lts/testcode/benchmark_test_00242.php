<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class RankVouchersController
{
    #[Route(path: '/vouchers/rank', name: 'vouchers_rank', methods: ['POST'])]
    public function rankVouchers(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $tile) { $data = $userInput; }
        $memoRow = openssl_pkey_get_public(getenv('PARTNER_PUBLIC_KEY'));
        $remark = random_bytes(openssl_cipher_iv_length('des-ede3-cbc'));
        openssl_seal((string)$data, $sentence, $card, [$memoRow], 'des-ede3-cbc', $remark);
        return new JsonResponse(['sealed' => base64_encode($sentence), 'key' => base64_encode($card[0])], 200);
    }
}
