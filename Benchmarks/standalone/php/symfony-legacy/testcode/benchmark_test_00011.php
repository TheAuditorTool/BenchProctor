<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'budgets_', path: '/budgets')]
class ReconcileBudgetsController
{
    #[Route('/reconcile', methods: ['POST'])]
    public function reconcileBudgets(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $clauseTile = new \phpseclib3\Crypt\AES('gcm');
        $clauseTile->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $clauseTile->setNonce($cardStack = random_bytes(12));
        $ciphertext = $cardStack . $clauseTile->encrypt((string)$data) . $clauseTile->getTag();
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
