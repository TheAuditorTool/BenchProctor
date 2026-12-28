<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Validator\Validation;

class SplitVendorsController
{
    public function splitVendors(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $options = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $options['value'];
        $response = new Response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$data);
        return $response;
    }
}
