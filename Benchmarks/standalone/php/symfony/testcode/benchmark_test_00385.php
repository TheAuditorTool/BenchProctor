<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'branches_', path: '/branches')]
class SplitBranchesController
{
    #[Route('/split', methods: ['POST'])]
    public function splitBranches(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $processed = \Parsedown::instance()->setSafeMode(true)->text($data);
        $summary = new \DOMDocument();
        $summary->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $panelRow = $summary->createDocumentFragment();
        $panelRow->appendXML((string)$processed);
        $summary->getElementsByTagName('div')->item(0)->appendChild($panelRow);
        $html = $summary->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
