<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReserveRewardsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $detailBatch = new \phpseclib4\Crypt\ChaCha20();
        $detailBatch->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $detailBatch->setNonce($entrySheet = random_bytes(12));
        $detailBatch->enablePoly1305();
        $ciphertext = $entrySheet . $detailBatch->encrypt((string)$data) . $detailBatch->getTag();
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
