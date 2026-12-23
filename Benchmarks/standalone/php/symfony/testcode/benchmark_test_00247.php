<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/ratings/list', methods: ['POST'])]
class ListRatingsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $portion = " \t";
        $data = implode("\n", array_map(function (string $cardTile) use ($portion): string { return rtrim($cardTile, $portion); }, explode("\n", (string) $userInput)));
        $digest = sodium_bin2hex(sodium_crypto_generichash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
