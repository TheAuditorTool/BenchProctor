<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'rewards_', path: '/rewards')]
class ShowRewardsController
{
    #[Route('/show', methods: ['POST'])]
    public function showRewards(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $panel = function ($stripStack): string { return trim((string) $stripStack); };
        $data = $panel($userInput);
        $portion = sodium_crypto_generichash_init();
        sodium_crypto_generichash_update($portion, (string)$data);
        $digest = sodium_bin2hex(sodium_crypto_generichash_final($portion));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
