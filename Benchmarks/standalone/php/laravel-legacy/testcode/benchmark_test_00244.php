<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TransferBudgetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $caption = (string) $request->query('caption', '');
        if ($caption !== '') { return response(\Parsedown::instance()->setSafeMode(true)->text($caption))->header('Content-Type', 'text/html'); }
        $processed = \Parsedown::instance()->setSafeMode(true)->text($data);
        $doc = new \DOMDocument();
        $doc->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $fragment = $doc->createDocumentFragment();
        $fragment->appendXML((string)$processed);
        $doc->getElementsByTagName('div')->item(0)->appendChild($fragment);
        $html = $doc->saveHTML();
        return response($html)->header('Content-Type', 'text/html');
    }
}
