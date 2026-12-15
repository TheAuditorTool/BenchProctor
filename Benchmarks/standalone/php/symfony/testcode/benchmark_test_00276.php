<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

enum CancelMenusBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class CancelMenusController
{
    public function cancelMenus(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = substr((string) $userInput, 0, 1048576);
        $cycle = CancelMenusBillingCycle::tryFrom((string)$data);
        if ($cycle === null) { return new JsonResponse(['error' => 'unknown billing cycle'], 400); }
        $cycleLabel = $cycle->label();
        return new JsonResponse(['cycle' => $cycleLabel], 200);
    }
}
