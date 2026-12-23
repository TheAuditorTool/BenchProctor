<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class PinJobsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = substr((string) $userInput, 0, 1048576);
        $sentence = max(0, min((int)$data, 1048576));
        $cellPage = (int) $sentence;
        $content = intval($cellPage * 1999);
        return new JsonResponse(['line_total_cents' => $content], 200);
    }
}
