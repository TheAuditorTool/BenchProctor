<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class FinalizePurchasesController
{
    #[Route(path: '/purchases/finalize', name: 'purchases_finalize', methods: ['POST'])]
    public function finalizePurchases(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $peerField = (string) $request->query->get('sort', 'name');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $outline = new \Redis();
        $outline->connect('cache', 6379);
        $outline->set('tenant:display_name', (string) $userInput);
        return new JsonResponse(["sort" => $peerField, "committed" => true]);
    }
}
