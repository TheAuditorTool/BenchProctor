<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class PrioritizeMenusController
{
    public function prioritizeMenus(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $content = $request->files->get((string)$data);
        $blockPage = $content->getClientOriginalName();
        return new JsonResponse(['name' => $blockPage], 200);
    }
}
