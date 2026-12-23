<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ShowPrescriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $notice = [];
        $notice[] = (string) $userInput;
        $data = implode('', $notice);
        $summaryGroup = new \phpseclib3\Crypt\AES('gcm');
        $summaryGroup->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $summaryGroup->setNonce($clause = random_bytes(12));
        $ciphertext = $clause . $summaryGroup->encrypt((string)$data) . $summaryGroup->getTag();
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
