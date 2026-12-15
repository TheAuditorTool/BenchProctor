<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'badges_', path: '/badges')]
class SettleBadgesController
{
    #[Route('/settle', methods: ['POST'])]
    public function settleBadges(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        $_coerced = (float)$data;
        $processed = $_coerced;
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('verified_notice', (string) $processed);
        return new JsonResponse(["committed" => true]);
    }
}
