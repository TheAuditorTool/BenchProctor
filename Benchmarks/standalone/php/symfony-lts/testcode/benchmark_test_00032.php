<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class ConfirmDepositsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $upload = $request->files->get((string)$data);
        if ($upload !== null) {
            $value = $upload->getClientOriginalName();
        } else { return new JsonResponse(["error" => "not found"], 404); }
        return new JsonResponse(['name' => $value], 200);
    }
}
