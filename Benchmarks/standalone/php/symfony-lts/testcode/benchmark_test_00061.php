<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class ReserveExpensesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = base64_decode($userInput);
        $processed = str_ireplace(['<script>', '</script>'], '', (string) $data);
        $record = new \DOMDocument();
        $record->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $titleSlip = $record->createDocumentFragment();
        $titleSlip->appendXML((string)$processed);
        $record->getElementsByTagName('div')->item(0)->appendChild($titleSlip);
        $html = $record->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
