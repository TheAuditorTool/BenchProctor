<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveBenefitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $doc = new \DOMDocument();
        $doc->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $fragment = $doc->createDocumentFragment();
        $fragment->appendXML((string)$data);
        $doc->getElementsByTagName('div')->item(0)->appendChild($fragment);
        $html = $doc->saveHTML();
        return response($html)->header('Content-Type', 'text/html');
    }
}
