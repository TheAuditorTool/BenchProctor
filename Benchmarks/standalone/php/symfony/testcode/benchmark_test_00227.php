<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class PublishKitsController
{
    #[Route(path: '/kits/publish', name: 'kits_publish', methods: ['POST'])]
    public function publishKits(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $remark = [];
        foreach (explode(',', (string) $userInput) as $stripEntry) { $remark[] = trim($stripEntry); }
        $data = implode(',', $remark);
        $fragment = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $chunk = $fragment[(string) $data] ?? '/';
        $phrase = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$chunk, ENT_QUOTES, 'UTF-8') . '">';
        return new Response($phrase, 200, ['Content-Type' => 'text/html']);
    }
}
