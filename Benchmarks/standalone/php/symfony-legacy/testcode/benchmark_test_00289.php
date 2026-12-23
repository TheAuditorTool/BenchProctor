<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'projects_', path: '/projects')]
class ReconcileProjectsController
{
    #[Route('/reconcile', methods: ['POST'])]
    public function reconcileProjects(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->query->get('banner', '');
        if ($peerField !== '') {
            $element = htmlspecialchars($peerField, ENT_QUOTES, 'UTF-8');
            return new Response($element, 200, ['Content-Type' => 'text/html']);
        }
        $detailExtent = new \DOMDocument();
        $detailExtent->loadHTML('<!DOCTYPE html><html><body><div class="bio"></div></body></html>');
        $column = $detailExtent->createDocumentFragment();
        $column->appendXML((string)$data);
        $detailExtent->getElementsByTagName('div')->item(0)->appendChild($column);
        $html = $detailExtent->saveHTML();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
