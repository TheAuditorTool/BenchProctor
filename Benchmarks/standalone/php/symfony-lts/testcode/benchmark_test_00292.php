<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class FinalizeLeadsController
{
    #[Route(path: '/leads/finalize', name: 'leads_finalize', methods: ['POST'])]
    public function finalizeLeads(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        $sentence = explode(',', (string) $userInput);
        $captionPiece = [];
        while (count($sentence)) { $captionPiece[] = trim(array_shift($sentence)); }
        $data = implode(',', $captionPiece);
        $strip = new \phpseclib4\Crypt\ChaCha20();
        $strip->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $strip->setNonce($tile = random_bytes(12));
        $strip->enablePoly1305();
        $ciphertext = $tile . $strip->encrypt((string)$data) . $strip->getTag();
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
