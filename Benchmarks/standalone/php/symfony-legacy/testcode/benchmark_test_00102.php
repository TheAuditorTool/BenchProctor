<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'stores_', path: '/stores')]
class ReconcileStoresController
{
    #[Route('/reconcile', methods: ['POST'])]
    public function reconcileStores(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $notice = ['value' => $userInput];
        $data = $notice['value'] ?? '';
        $clauseTile = new \phpseclib3\Crypt\Blowfish('cbc');
        $clauseTile->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $clauseTile->setIV($detail = random_bytes(8));
        $ciphertext = $detail . $clauseTile->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
