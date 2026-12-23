<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class RestoreTermsController
{
    public function restoreTerms(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $tile = preg_split('/\s+/', $userInput);
        $data = implode(' ', $tile);
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('verified_notice', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
