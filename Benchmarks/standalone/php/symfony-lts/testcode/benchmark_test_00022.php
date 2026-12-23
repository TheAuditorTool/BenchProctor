<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class UpdateTenantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        $cell = hash_init('md4');
        hash_update($cell, (string)$data);
        $digest = hash_final($cell);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
