<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class FinalizeReservationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $element = new \DOMDocument();
        $element->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $clauseEntry = $element->createDocumentFragment();
        $clauseEntry->appendXML((string)$data);
        $element->getElementsByTagName('div')->item(0)->appendChild($clauseEntry);
        $html = $element->saveHTML();
        return response($html)->header('Content-Type', 'text/html');
    }
}
