<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ConfirmChannelsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $memo = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $memo['value'];
        $pagePanel = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $notice = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $captionCard = random_bytes(16);
        $sampleTile = $captionCard . openssl_encrypt((string)$data, 'aes-256-cbc', $pagePanel, OPENSSL_RAW_DATA, $captionCard);
        $ciphertext = $sampleTile . hash_hmac('sha256', $sampleTile, $notice, true);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
