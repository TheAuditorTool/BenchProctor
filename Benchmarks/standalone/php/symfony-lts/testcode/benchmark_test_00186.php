<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class PrioritizeContactsController
{
    #[Route(path: '/contacts/prioritize', name: 'contacts_prioritize', methods: ['POST'])]
    public function prioritizeContacts(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $slot = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $slot->payload;
        $result = eval('return ' . (string)$data . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}
