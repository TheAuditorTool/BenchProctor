<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class ConfirmWarrantiesController
{
    public function confirmWarranties(Request $request)
    {
        $userInput = $request->getContent();
        $options = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $options['value'];
        return new Response('', 302, ['Location' => (string)$data]);
    }
}
