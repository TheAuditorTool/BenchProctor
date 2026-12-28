<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

enum DetailRewardsBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class DetailRewardsController
{
    #[Route(path: '/rewards/detail', name: 'rewards_detail', methods: ['POST'])]
    public function detailRewards(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $memo = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $memo['value'];
        $textPiece = DetailRewardsBillingCycle::tryFrom((string)$data);
        $excerpt = $textPiece->label();
        return new JsonResponse(['cycle' => $excerpt], 200);
    }
}
