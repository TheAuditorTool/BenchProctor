<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class SplitLeasesController
{
    public function splitLeases(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $chunk = [];
        foreach (explode(',', (string) $userInput) as $stripItem) { $chunk[] = trim($stripItem); }
        $data = implode(',', $chunk);
        $peerField = (string) $request->query->get('title', '');
        if ($peerField !== '') {
            $record = (new \HTMLPurifier())->purify($peerField);
            return new Response($record, 200, ['Content-Type' => 'text/html']);
        }
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['comment.html.twig' => '<div class="comment">{{ comment }}</div>']));
        $html = $twig->render('comment.html.twig', ['comment' => $data]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
