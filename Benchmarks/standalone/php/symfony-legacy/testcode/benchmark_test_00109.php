<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ResumeWorkordersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $notice = new \phpseclib3\Crypt\Blowfish('cbc');
        $notice->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $notice->setIV($extentRecord = random_bytes(8));
        $ciphertext = $extentRecord . $notice->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
