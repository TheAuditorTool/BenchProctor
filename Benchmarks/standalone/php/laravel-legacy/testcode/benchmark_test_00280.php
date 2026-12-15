<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceDevicesController
{
    public function priceDevices(Request $request)
    {
        $userInput = $request->json('payload', '');
        $data = str_replace("\0", '', $userInput);
        $doc = new \DOMDocument();
        $doc->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $fragment = $doc->createDocumentFragment();
        $fragment->appendXML((string)$data);
        $doc->getElementsByTagName('div')->item(0)->appendChild($fragment);
        $html = $doc->saveHTML();
        return response($html)->header('Content-Type', 'text/html');
    }
}
