<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class LockBenefitsController
{
    #[Route(path: '/benefits/lock', name: 'benefits_lock', methods: ['POST'])]
    public function lockBenefits(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = vsprintf('%1$s', [$userInput]);
        $element = (int) $data;
        $stripBlock = intval($element * 1999);
        return new JsonResponse(['line_total_cents' => $stripBlock], 200);
    }
}
