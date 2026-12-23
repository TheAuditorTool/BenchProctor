<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ResumeAgreementsController
{
    #[Route(path: '/agreements/resume', name: 'agreements_resume', methods: ['POST'])]
    public function resumeAgreements(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $note): string => strtoupper($note[0]), (string) $userInput);
        $processed = \Parsedown::instance()->setSafeMode(true)->text($data);
        $noticeLot = new \DOMDocument();
        $noticeLot->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $tile = $noticeLot->createDocumentFragment();
        $tile->appendXML((string)$processed);
        $noticeLot->getElementsByTagName('div')->item(0)->appendChild($tile);
        $html = $noticeLot->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
