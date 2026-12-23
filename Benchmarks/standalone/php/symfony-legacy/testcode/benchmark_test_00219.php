<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

enum ReschedulePurchasesBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class ReschedulePurchasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $card = ReschedulePurchasesBillingCycle::tryFrom((string)$userInput) ?? ReschedulePurchasesBillingCycle::Monthly;
        $remarkPiece = $card->label();
        return new JsonResponse(['cycle' => $remarkPiece], 200);
    }
}
