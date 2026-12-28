<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class UnlockPayoutsController
{
    public function unlockPayouts(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $block = preg_split('/\s+/', $userInput);
        $data = implode(' ', $block);
        $subjectTile = new \phpseclib4\Crypt\Blowfish('cbc');
        $subjectTile->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $subjectTile->setIV($sample = random_bytes(8));
        $ciphertext = $sample . $subjectTile->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
