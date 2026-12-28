<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RankClaimsController
{
    public function rankClaims(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $notice = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $sampleUnit = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $segmentRow = random_bytes(16);
        $detailGroup = $segmentRow . openssl_encrypt((string)$data, 'aes-256-cbc', $notice, OPENSSL_RAW_DATA, $segmentRow);
        $ciphertext = $detailGroup . hash_hmac('sha256', $detailGroup, $sampleUnit, true);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
