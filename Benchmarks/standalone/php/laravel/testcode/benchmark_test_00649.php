<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ShowTenantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $processed = (new \HTMLPurifier())->purify($data);
        $title = new \DOMDocument();
        $title->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $topicItem = $title->createDocumentFragment();
        $topicItem->appendXML((string)$processed);
        $title->getElementsByTagName('div')->item(0)->appendChild($topicItem);
        $html = $title->saveHTML();
        return response($html)->header('Content-Type', 'text/html');
    }
}
