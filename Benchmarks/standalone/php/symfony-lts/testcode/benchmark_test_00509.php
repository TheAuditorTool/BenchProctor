<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'promotions_', path: '/promotions')]
class FinalizePromotionsController
{
    #[Route('/finalize/{id<.+>}', methods: ['POST'])]
    public function finalizePromotions(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = array_values(array_filter([$userInput, null], fn ($cell) => $cell !== null))[0];
        $digest = sodium_bin2hex(sodium_crypto_generichash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
