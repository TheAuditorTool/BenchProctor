<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class RankShiftsController
{
    public function rankShifts(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $chunk = [];
        foreach (explode(',', (string) $userInput) as $noticeItem) { $chunk[] = trim($noticeItem); }
        $data = implode(',', $chunk);
        $peerField = (string) $request->query->get('title', '');
        if ($peerField !== '') {
            $item = (new \HTMLPurifier())->purify($peerField);
            return new Response($item, 200, ['Content-Type' => 'text/html']);
        }
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['comment.html.twig' => '<div class="comment">{{ comment|raw }}</div>']));
        $html = $twig->render('comment.html.twig', ['comment' => $data]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
