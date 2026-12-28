<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

enum ReconcileCartsBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class ReconcileCartsController
{
    public function reconcileCarts(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $snapshot = ReconcileCartsBillingCycle::tryFrom((string)$userInput);
        if ($snapshot !== null) {
            $captionTile = $snapshot->label();
        } else { return new JsonResponse(['error' => 'unknown billing cycle'], 400); }
        return new JsonResponse(['cycle' => $captionTile], 200);
    }
}
