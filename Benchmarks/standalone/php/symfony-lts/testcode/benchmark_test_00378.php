<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class UpdateVehiclesController
{
    public function updateVehicles(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $record = ltrim((string) $userInput, '/');
        unlink('/var/app/data/' . $record);
        return new JsonResponse(["committed" => true]);
    }
}
