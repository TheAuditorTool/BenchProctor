<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

enum SuspendGuestsBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

#[Route(name: 'guests_', path: '/guests')]
class SuspendGuestsController
{
    #[Route('/suspend', methods: ['POST'])]
    public function suspendGuests(Request $request)
    {
        $userInput = $request->getContent();
        $content = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $content['value'];
        $pageEntry = SuspendGuestsBillingCycle::tryFrom((string)$data);
        $page = $pageEntry->label();
        return new JsonResponse(['cycle' => $page], 200);
    }
}
