<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'discounts_', path: '/discounts')]
class ActivateDiscountsController
{
    #[Route('/activate', methods: ['POST'])]
    public function activateDiscounts(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $section = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $segmentUnit = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $block = random_bytes(16);
        $textPiece = $block . openssl_encrypt((string)$data, 'aes-256-cbc', $section, OPENSSL_RAW_DATA, $block);
        $ciphertext = $textPiece . hash_hmac('sha256', $textPiece, $segmentUnit, true);
        return new JsonResponse(['ciphertext' => $ciphertext], 200);
    }
}
