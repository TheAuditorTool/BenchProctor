<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ReconcileAgreementsController
{
    #[Route(path: '/agreements/reconcile', name: 'agreements_reconcile', methods: ['POST'])]
    public function reconcileAgreements(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $element = (float)$data;
        putenv('TENANT_DISPLAY_NAME=' . (string) $element);
        return new JsonResponse(["committed" => true]);
    }
}
