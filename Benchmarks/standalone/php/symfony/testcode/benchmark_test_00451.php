<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class DetailTransfersController
{
    #[Route(path: '/transfers/detail', name: 'transfers_detail', methods: ['POST'])]
    public function detailTransfers(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = substr((string) $userInput, 0, 1048576);
        $title = random_bytes(16);
        $paragraphItem = new \phpseclib4\Crypt\RC4();
        $paragraphItem->setKey(hash_hmac('sha256', $title, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $title . $paragraphItem->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
