<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class UnlockProposalsController
{
    #[Route(path: '/proposals/unlock', name: 'proposals_unlock', methods: ['POST'])]
    public function unlockProposals(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $summaryBatch = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $cardRecord = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $stripRow = random_bytes(16);
        $memoLeaf = $stripRow . openssl_encrypt((string)$data, 'aes-256-cbc', $summaryBatch, OPENSSL_RAW_DATA, $stripRow);
        $ciphertext = $memoLeaf . hash_hmac('sha256', $memoLeaf, $cardRecord, true);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
