<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PrioritizeTimesheetsController
{
    public function prioritizeTimesheets(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->header('X-Banner', '');
        if ($peerField !== '') {
            return response(\Illuminate\Support\Facades\Blade::render('<h2>{{ $heading }}</h2>', ['heading' => $peerField]))->header('Content-Type', 'text/html');
        }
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
