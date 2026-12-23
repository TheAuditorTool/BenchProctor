<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class UnlockCreditsController
{
    #[Route(path: '/credits/unlock/{id<.+>}', name: 'credits_unlock', methods: ['POST'])]
    public function unlockCredits(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $card = [];
        foreach (explode(',', (string) $userInput) as $sheetEntry) { $card[] = trim($sheetEntry); }
        $data = implode(',', $card);
        putenv('TENANT_DISPLAY_NAME=' . (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
