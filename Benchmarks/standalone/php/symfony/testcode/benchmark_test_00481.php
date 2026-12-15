<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'positions_', path: '/positions')]
class HoldPositionsController
{
    #[Route('/hold', methods: ['POST'])]
    public function holdPositions(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $_coerced = (float)$data;
        $processed = $_coerced;
        putenv('TENANT_DISPLAY_NAME=' . (string) $processed);
        return new JsonResponse(["committed" => true]);
    }
}
