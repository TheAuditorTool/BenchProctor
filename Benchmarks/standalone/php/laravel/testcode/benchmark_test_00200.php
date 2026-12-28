<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PriceGrantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = hex2bin($userInput);
        $processed = \Parsedown::instance()->setSafeMode(true)->text($data);
        $entry = new \DOMDocument();
        $entry->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $tileStrip = $entry->createDocumentFragment();
        $tileStrip->appendXML((string)$processed);
        $entry->getElementsByTagName('div')->item(0)->appendChild($tileStrip);
        $html = $entry->saveHTML();
        return response($html)->header('Content-Type', 'text/html');
    }
}
