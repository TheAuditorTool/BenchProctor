<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class SummarizeCategoriesController
{
    public function summarizeCategories(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = urldecode($userInput);
        $item = ltrim((string) $data, '/');
        $content = file_get_contents('/var/app/data/' . (string)$item);
        return new JsonResponse(['content' => $content], 200);
    }
}
