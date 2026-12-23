<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/addresses/pin', methods: ['POST'])]
class PinAddressesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $outline = preg_split('/\s+/', $userInput);
        $data = implode(' ', $outline);
        $detailExtent = new \phpseclib3\Crypt\AES('gcm');
        $detailExtent->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $detailExtent->setNonce($detail = random_bytes(12));
        $ciphertext = $detail . $detailExtent->encrypt((string)$data) . $detailExtent->getTag();
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
