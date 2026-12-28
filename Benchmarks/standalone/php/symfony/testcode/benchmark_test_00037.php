<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'orders_', path: '/orders')]
class CancelOrdersController
{
    #[Route('/cancel', methods: ['POST'])]
    public function cancelOrders(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        $sample = [];
        foreach (explode(',', (string) $userInput) as $clausePart) { $sample[] = trim($clausePart); }
        $data = implode(',', $sample);
        $block = new \phpseclib4\Crypt\ChaCha20();
        $block->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $block->setNonce($piecePage = random_bytes(12));
        $block->enablePoly1305();
        $ciphertext = $piecePage . $block->encrypt((string)$data) . $block->getTag();
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
