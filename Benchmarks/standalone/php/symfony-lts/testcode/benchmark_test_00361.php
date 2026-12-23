<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'shipments_', path: '/shipments')]
class ReserveShipmentsController
{
    #[Route('/reserve', methods: ['POST'])]
    public function reserveShipments(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $page = [];
        foreach (explode(',', (string) $userInput) as $cellExtent) { $page[] = trim($cellExtent); }
        $data = implode(',', $page);
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $card = new \DOMDocument();
        $card->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $draft = $card->createDocumentFragment();
        $draft->appendXML((string)$data);
        $card->getElementsByTagName('div')->item(0)->appendChild($draft);
        $html = $card->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
