<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

enum ActivatePickupsBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class ActivatePickupsController
{
    public function activatePickups(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = (!empty($userInput)) ? $userInput : '';
        $panel = ActivatePickupsBillingCycle::tryFrom((string)$data);
        $snapshotRecord = $panel->label();
        return new JsonResponse(['cycle' => $snapshotRecord], 200);
    }
}
