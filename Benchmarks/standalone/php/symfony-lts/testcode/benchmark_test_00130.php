<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class ReserveCollectionsController
{
    public function reserveCollections(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        $draft = hash_init('sha256');
        hash_update($draft, (string)$data);
        $digest = hash_final($draft);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
