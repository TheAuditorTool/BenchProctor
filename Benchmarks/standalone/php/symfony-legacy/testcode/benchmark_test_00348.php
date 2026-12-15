<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

enum SuspendSuppliersBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

#[Route('/suppliers/suspend', methods: ['POST'])]
class SuspendSuppliersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $cycle = SuspendSuppliersBillingCycle::tryFrom((string)$data);
        if ($cycle === null) { return new JsonResponse(['error' => 'unknown billing cycle'], 400); }
        $cycleLabel = $cycle->label();
        return new JsonResponse(['cycle' => $cycleLabel], 200);
    }
}
