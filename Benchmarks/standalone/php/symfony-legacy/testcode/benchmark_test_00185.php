<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ReconcileAccountsController
{
    #[Route(path: '/accounts/reconcile', name: 'accounts_reconcile', methods: ['POST'])]
    public function reconcileAccounts(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        $_coerced = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $parsedBool = $_coerced;
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('verified_notice', (string) $parsedBool);
        return new JsonResponse(["committed" => true]);
    }
}
