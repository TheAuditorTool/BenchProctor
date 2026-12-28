<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class ReconcilePromotionsController
{
    public function reconcilePromotions(Request $request)
    {
        $userInput = $request->getContent();
        $data = base64_decode($userInput);
        $processed = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
        $sheet = new \DOMDocument();
        $sheet->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $sentenceLine = $sheet->createDocumentFragment();
        $sentenceLine->appendXML((string)$processed);
        $sheet->getElementsByTagName('div')->item(0)->appendChild($sentenceLine);
        $html = $sheet->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
