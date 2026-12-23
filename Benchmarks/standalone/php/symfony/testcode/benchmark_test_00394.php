<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class PublishProjectsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sentence = [];
        $sentence[] = (string) $userInput;
        $data = implode('', $sentence);
        $digest = hash('sha256', (string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
