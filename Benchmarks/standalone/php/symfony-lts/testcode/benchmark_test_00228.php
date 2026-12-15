<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ReconcileTrainingsController
{
    #[Route(path: '/trainings/reconcile', name: 'trainings_reconcile', methods: ['POST'])]
    public function reconcileTrainings(Request $request)
    {
        $userInput = $request->getContent();
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $processed = $data;
        $sharedStore = new \Redis();
        $sharedStore->connect('cache', 6379);
        $sharedStore->set('tenant:display_name', (string) $processed);
        return new JsonResponse(["committed" => true]);
    }
}
