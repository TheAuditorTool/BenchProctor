<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class FinalizeFacilitiesController
{
    #[Route(path: '/facilities/finalize', name: 'facilities_finalize', methods: ['POST'])]
    public function finalizeFacilities(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $result = eval('return ' . (string)$data . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}
