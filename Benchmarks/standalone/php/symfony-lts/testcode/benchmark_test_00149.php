<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/tickets/update', methods: ['POST'])]
class UpdateTicketsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $strip = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $strip->payload;
        $passageRow = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $result = eval('return ' . (string)$passageRow . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}
