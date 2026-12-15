<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class PauseTimesheetsController
{
    public function pauseTimesheets(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        file_get_contents((string)$data, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return new JsonResponse(["committed" => true]);
    }
}
