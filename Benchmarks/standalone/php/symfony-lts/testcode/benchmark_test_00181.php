<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class UnlockPayoutsController
{
    #[Route(path: '/payouts/unlock', name: 'payouts_unlock', methods: ['POST'])]
    public function unlockPayouts(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $form = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $form->payload;
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $processed = $data;
        putenv('TENANT_DISPLAY_NAME=' . (string) $processed);
        return new JsonResponse(["committed" => true]);
    }
}
