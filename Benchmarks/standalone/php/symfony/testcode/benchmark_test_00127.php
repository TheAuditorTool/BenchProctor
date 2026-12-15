<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/assets/rate', methods: ['POST'])]
class RateAssetsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        ['value' => $data] = ['value' => $userInput];
        $result = eval('return ' . (string)$data . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}
