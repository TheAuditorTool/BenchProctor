<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'guests_', path: '/guests')]
class TransferGuestsController
{
    #[Route('/transfer', methods: ['POST'])]
    public function transferGuests(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        unlink('/var/app/data/' . $userInput);
        return new JsonResponse(["committed" => true]);
    }
}
