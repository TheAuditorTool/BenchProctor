<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

enum ReassignWarehousesBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class ReassignWarehousesController
{
    public function reassignWarehouses(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $phrase = ReassignWarehousesBillingCycle::tryFrom((string)$data) ?? ReassignWarehousesBillingCycle::Monthly;
        $elementBatch = $phrase->label();
        return new JsonResponse(['cycle' => $elementBatch], 200);
    }
}
