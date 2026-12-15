<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Validator\Validation;

class SuspendPaymentsController
{
    public function suspendPayments(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        $lookup = function () use ($data) {
            passthru('whois -- ' . (string)$data);
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($lookup, 200, ['Content-Type' => 'text/plain']);
    }
}
