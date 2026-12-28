<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class PinMilestonesController
{
    public function pinMilestones(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $record = preg_split('/\s+/', $userInput);
        $data = implode(' ', $record);
        $cellGroup = crc32((string)$data);
        $digest = sprintf('%08x', $cellGroup);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
