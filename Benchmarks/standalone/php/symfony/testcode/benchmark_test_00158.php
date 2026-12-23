<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class PauseTermsController
{
    #[Route(path: '/terms/pause', name: 'terms_pause', methods: ['POST'])]
    public function pauseTerms(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $result = eval('return ' . (string)$userInput . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}
