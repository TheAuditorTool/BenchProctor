<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

class PublishContractsController
{
    public function publishContracts(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $peerField = (string) $request->query->get('tag', 'general');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_tag', $peerField);
        $page = new \DOMDocument();
        $page->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $fieldPiece = $page->createDocumentFragment();
        $fieldPiece->appendXML((string)$userInput);
        $page->getElementsByTagName('div')->item(0)->appendChild($fieldPiece);
        $html = $page->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
