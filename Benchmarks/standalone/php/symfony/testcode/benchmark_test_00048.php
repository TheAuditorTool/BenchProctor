<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class DuplicatePurchasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $card = max(0, min((int)$data, 1048576));
        $titleExtent = (int) $card;
        $caption = (int) ($titleExtent + 1);
        return new JsonResponse(['allocated' => $caption], 200);
    }
}
