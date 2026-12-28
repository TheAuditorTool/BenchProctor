<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class DuplicateGrantsController
{
    public function duplicateGrants(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $element = [];
        $element[] = (string) $userInput;
        $data = implode('', $element);
        $phrasePanel = array_map('intval', explode(',', (string) $data));
        $caption = (int) (array_sum($phrasePanel) * 1999);
        return new JsonResponse(['order_total_cents' => $caption], 200);
    }
}
