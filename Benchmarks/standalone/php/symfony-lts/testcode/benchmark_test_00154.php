<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'fleets_', path: '/fleets')]
class PrioritizeFleetsController
{
    #[Route('/prioritize', methods: ['POST'])]
    public function prioritizeFleets(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $content = '/var/app/data/' . basename($userInput);
        unlink((string)$content);
        return new JsonResponse(["committed" => true]);
    }
}
