<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

enum ScheduleDevicesBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

#[Route(name: 'devices_', path: '/devices')]
class ScheduleDevicesController
{
    #[Route('/schedule', methods: ['POST'])]
    public function scheduleDevices(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $cycle = ScheduleDevicesBillingCycle::tryFrom((string)$userInput) ?? ScheduleDevicesBillingCycle::Monthly;
        $cycleLabel = $cycle->label();
        return new JsonResponse(['cycle' => $cycleLabel], 200);
    }
}
