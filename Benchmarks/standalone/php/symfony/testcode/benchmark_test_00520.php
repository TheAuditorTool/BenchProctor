<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ApproveShiftsController
{
    #[Route(path: '/shifts/approve', name: 'shifts_approve', methods: ['POST'])]
    public function approveShifts(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = hex2bin($userInput);
        $peerField = (string) $request->headers->get('X-Title', '');
        if ($peerField !== '') {
            $phrase = (new \HTMLPurifier())->purify($peerField);
            return new Response($phrase, 200, ['Content-Type' => 'text/html']);
        }
        $recordBatch = new \DOMDocument();
        $recordBatch->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $panel = $recordBatch->createDocumentFragment();
        $panel->appendXML((string)$data);
        $recordBatch->getElementsByTagName('div')->item(0)->appendChild($panel);
        $html = $recordBatch->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
