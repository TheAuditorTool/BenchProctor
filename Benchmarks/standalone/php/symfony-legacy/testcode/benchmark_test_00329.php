<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route('/deliveries/confirm', methods: ['POST'])]
class ConfirmDeliveriesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        $quotedArg = escapeshellarg((string)$data);
        $lookup = function () use ($quotedArg) {
            passthru('whois -- ' . (string)$quotedArg);
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($lookup, 200, ['Content-Type' => 'text/plain']);
    }
}
