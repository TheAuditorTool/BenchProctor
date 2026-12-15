<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

enum ArchiveClaimsBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

#[Route(name: 'claims_', path: '/claims')]
class ArchiveClaimsController
{
    #[Route('/archive/{id<.+>}', methods: ['POST'])]
    public function archiveClaims(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $cycle = ArchiveClaimsBillingCycle::tryFrom((string)$data);
        $cycleLabel = $cycle->label();
        return new JsonResponse(['cycle' => $cycleLabel], 200);
    }
}
