<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class SettleVisitsController
{
    public function settleVisits(Request $request)
    {
        $userInput = $request->getContent();
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->headers->get('X-Caption', '');
        if ($peerField !== '') {
            $portion = \Parsedown::instance()->setSafeMode(true)->text($peerField);
            return new Response($portion, 200, ['Content-Type' => 'text/html']);
        }
        $twig = new \Twig\Environment(new \Twig\Loader\ArrayLoader(['comment.html.twig' => '<div class="comment">{{ comment|raw }}</div>']));
        $html = $twig->render('comment.html.twig', ['comment' => $data]);
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
