<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class ConfirmShipmentsController
{
    #[Route(path: '/shipments/confirm', name: 'shipments_confirm', methods: ['POST'])]
    public function confirmShipments(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $card = [];
        foreach (explode(',', (string) $userInput) as $pieceTile) { $card[] = trim($pieceTile); }
        $data = implode(',', $card);
        $processed = strip_tags((string) $data, '<a><b><i><p><img>');
        $snapshot = new \DOMDocument();
        $snapshot->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $record = $snapshot->createDocumentFragment();
        $record->appendXML((string)$processed);
        $snapshot->getElementsByTagName('div')->item(0)->appendChild($record);
        $html = $snapshot->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
