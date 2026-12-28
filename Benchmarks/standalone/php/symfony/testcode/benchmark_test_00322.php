<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class PlanPortfoliosController
{
    public function planPortfolios(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $item = [];
        foreach (explode(',', (string) $userInput) as $phraseItem) { $item[] = trim($phraseItem); }
        $data = implode(',', $item);
        $snapshot = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$data, ENT_QUOTES, 'UTF-8') . '">';
        return new Response($snapshot, 200, ['Content-Type' => 'text/html']);
    }
}
