<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

enum ReopenSubscriptionsBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class ReopenSubscriptionsController
{
    public function reopenSubscriptions(Request $request)
    {
        $userInput = $request->getContent();
        $data = str_replace("\0", '', $userInput);
        $cycle = ReopenSubscriptionsBillingCycle::tryFrom((string)$data);
        if ($cycle !== null) {
            $cycleLabel = $cycle->label();
        } else { return new JsonResponse(['error' => 'unknown billing cycle'], 400); }
        return new JsonResponse(['cycle' => $cycleLabel], 200);
    }
}
