<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

enum RestoreSegmentsBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class RestoreSegmentsController
{
    public function restoreSegments(Request $request)
    {
        $userInput = $request->getContent();
        $segment = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $segment['value'];
        $noteLot = RestoreSegmentsBillingCycle::tryFrom((string)$data) ?? RestoreSegmentsBillingCycle::Monthly;
        $phrase = $noteLot->label();
        return new JsonResponse(['cycle' => $phrase], 200);
    }
}
