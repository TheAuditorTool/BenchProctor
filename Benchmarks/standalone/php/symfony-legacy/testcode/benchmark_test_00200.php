<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'registrations_', path: '/registrations')]
class ReviewRegistrationsController
{
    #[Route('/review', methods: ['POST'])]
    public function reviewRegistrations(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->query->get('banner', '');
        if ($peerField !== '') {
            $column = htmlspecialchars($peerField, ENT_QUOTES, 'UTF-8');
            return new Response($column, 200, ['Content-Type' => 'text/html']);
        }
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $sheetRow = new \DOMDocument();
        $sheetRow->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $element = $sheetRow->createDocumentFragment();
        $element->appendXML((string)$data);
        $sheetRow->getElementsByTagName('div')->item(0)->appendChild($element);
        $html = $sheetRow->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
