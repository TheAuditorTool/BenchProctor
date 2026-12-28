<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

enum RestoreRatingsBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

#[Route('/ratings/restore', methods: ['POST'])]
class RestoreRatingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $excerpt = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $excerpt['value'];
        $extentPage = RestoreRatingsBillingCycle::tryFrom((string)$data);
        if ($extentPage !== null) {
            $posting = $extentPage->label();
        } else { return new JsonResponse(['error' => 'unknown billing cycle'], 400); }
        return new JsonResponse(['cycle' => $posting], 200);
    }
}
