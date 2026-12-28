<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class ReserveShiftsController
{
    #[Route(path: '/shifts/reserve', name: 'shifts_reserve', methods: ['POST'])]
    public function reserveShifts(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->headers->get('X-Region', 'north');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_region', $peerField);
        $excerpt = new \DOMDocument();
        $excerpt->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $partTile = $excerpt->createDocumentFragment();
        $partTile->appendChild($excerpt->createTextNode((string)$data));
        $excerpt->getElementsByTagName('div')->item(0)->appendChild($partTile);
        $html = $excerpt->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
