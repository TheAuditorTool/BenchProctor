<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class ExtendPrescriptionsController
{
    #[Route(path: '/prescriptions/extend', name: 'prescriptions_extend', methods: ['POST'])]
    public function extendPrescriptions(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        if (!preg_match('#^[[:print:]]+$#D', $userInput)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        putenv('TENANT_DISPLAY_NAME=' . (string) $userInput);
        return new JsonResponse(["committed" => true]);
    }
}
