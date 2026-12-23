<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'claims_', path: '/claims')]
class SuspendClaimsController
{
    #[Route('/suspend', methods: ['POST'])]
    public function suspendClaims(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $page = [];
        $page[] = (string) $userInput;
        $data = implode('', $page);
        $cardEntry = new \phpseclib3\Crypt\Blowfish('cbc');
        $cardEntry->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $cardEntry->setIV($detail = random_bytes(8));
        $ciphertext = $detail . $cardEntry->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
