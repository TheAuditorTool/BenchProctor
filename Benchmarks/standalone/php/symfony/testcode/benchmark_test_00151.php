<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

enum ReconcileJobsBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

#[Route(name: 'jobs_', path: '/jobs')]
class ReconcileJobsController
{
    #[Route('/reconcile', methods: ['POST'])]
    public function reconcileJobs(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = mb_convert_encoding((string) $userInput, 'UTF-8', 'UTF-8');
        $cycle = ReconcileJobsBillingCycle::tryFrom((string)$data) ?? ReconcileJobsBillingCycle::Monthly;
        $cycleLabel = $cycle->label();
        return new JsonResponse(['cycle' => $cycleLabel], 200);
    }
}
