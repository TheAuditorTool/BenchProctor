<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class SuspendClaimsController
{
    #[Route(path: '/claims/suspend', name: 'claims_suspend', methods: ['POST'])]
    public function suspendClaims(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $processed = $data;
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('verified_notice', (string) $processed);
        return new JsonResponse(["committed" => true]);
    }
}
