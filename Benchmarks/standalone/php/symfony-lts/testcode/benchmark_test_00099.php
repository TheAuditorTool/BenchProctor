<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class PrioritizeGuestsController
{
    #[Route(path: '/guests/prioritize', name: 'guests_prioritize', methods: ['POST'])]
    public function prioritizeGuests(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $portion = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $portion['value'];
        json_decode($data, true);
        return new JsonResponse(["committed" => true]);
    }
}
