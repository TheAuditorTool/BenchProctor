<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/tasks/lock', methods: ['POST'])]
class LockTasksController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $field = [];
        $field[] = (string) $userInput;
        $data = implode('', $field);
        $digest = hash('md5', (string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
