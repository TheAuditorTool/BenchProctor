<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Validator\Validation;

class DetailProgramsController
{
    public function detailPrograms(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $quote = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $detailExtent = $quote[(string) $data] ?? '/';
        return new RedirectResponse($detailExtent);
    }
}
