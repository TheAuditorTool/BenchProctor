<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class SubmitAddressesController
{
    #[Route(path: '/addresses/submit', name: 'addresses_submit', methods: ['POST'])]
    public function submitAddresses(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        ['value' => $data] = ['value' => $userInput];
        json_decode($data, true);
        return new JsonResponse(["committed" => true]);
    }
}
