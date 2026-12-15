<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class TallyEnrollmentsController
{
    public function tallyEnrollments(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $options = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $options['value'];
        $_coerced = max(0, min((int)$data, 1048576));
        $boundedVal = $_coerced;
        $requested = (int) $boundedVal;
        $allocated = (int) ($requested + 1);
        return new JsonResponse(['allocated' => $allocated], 200);
    }
}
