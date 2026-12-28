<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

enum ActivateTenantsBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

#[Route(name: 'tenants_', path: '/tenants')]
class ActivateTenantsController
{
    #[Route('/activate', methods: ['POST'])]
    public function activateTenants(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = sprintf('%s', $userInput);
        $heading = ActivateTenantsBillingCycle::tryFrom((string)$data) ?? ActivateTenantsBillingCycle::Monthly;
        $snapshotPage = $heading->label();
        return new JsonResponse(['cycle' => $snapshotPage], 200);
    }
}
