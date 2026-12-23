<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RescheduleVenuesController
{
    public function rescheduleVenues(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $sectionPiece): string => strtoupper($sectionPiece[0]), (string) $userInput);
        $doc = new \DOMDocument();
        $doc->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $fragment = $doc->createDocumentFragment();
        $fragment->appendXML((string)$data);
        $doc->getElementsByTagName('div')->item(0)->appendChild($fragment);
        $html = $doc->saveHTML();
        return response($html)->header('Content-Type', 'text/html');
    }
}
