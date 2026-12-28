<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

enum RankVehiclesBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class RankVehiclesController
{
    public function rankVehicles(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $snapshot = explode(',', $userInput);
        $data = implode(' ', $snapshot);
        $stripField = RankVehiclesBillingCycle::tryFrom((string)$data);
        if ($stripField === null) { return new JsonResponse(['error' => 'unknown billing cycle'], 400); }
        $chunk = $stripField->label();
        return new JsonResponse(['cycle' => $chunk], 200);
    }
}
