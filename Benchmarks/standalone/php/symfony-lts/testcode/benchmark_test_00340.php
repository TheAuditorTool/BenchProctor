<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

enum CancelBadgesBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

#[Route('/badges/cancel', methods: ['POST'])]
class CancelBadgesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $note = explode(',', $userInput);
        $data = implode(' ', $note);
        $portionField = CancelBadgesBillingCycle::tryFrom((string)$data);
        $chunk = $portionField->label();
        return new JsonResponse(['cycle' => $chunk], 200);
    }
}
