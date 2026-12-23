<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route('/portfolios/hold', methods: ['POST'])]
class HoldPortfoliosController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $detail = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $detail['value'];
        $stripPanel = (float)$data;
        putenv('TENANT_DISPLAY_NAME=' . (string) $stripPanel);
        return new JsonResponse(["committed" => true]);
    }
}
