<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class CloseSubscriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->headers->get('X-Next', 'home');
        $title = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $cellStrip = $title[(string) $peerField] ?? '/';
        $request->getSession()->set('last_next', $cellStrip);
        $heading = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $topic = $heading[(string) $data] ?? '/';
        return new Response('', 302, ['Location' => (string)$topic]);
    }
}
