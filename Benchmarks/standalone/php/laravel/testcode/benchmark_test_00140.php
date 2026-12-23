<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SplitBookingsController
{
    public function splitBookings(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $notice): string => strtoupper($notice[0]), (string) $userInput);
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
