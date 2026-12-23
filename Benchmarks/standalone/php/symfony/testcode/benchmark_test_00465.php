<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

enum AssignEstimatesBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

#[Route('/estimates/assign', methods: ['POST'])]
class AssignEstimatesController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $item = AssignEstimatesBillingCycle::tryFrom((string)$data);
        if ($item === null) { return new JsonResponse(['error' => 'unknown billing cycle'], 400); }
        $passageColumn = $item->label();
        return new JsonResponse(['cycle' => $passageColumn], 200);
    }
}
