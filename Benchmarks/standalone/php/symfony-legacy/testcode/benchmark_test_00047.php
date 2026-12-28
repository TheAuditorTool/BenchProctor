<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/ratings/detail', methods: ['POST'])]
class DetailRatingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->headers->get('X-Next', 'home');
        $part = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $summaryField = $part[(string) $peerField] ?? '/';
        $request->getSession()->set('last_next', $summaryField);
        $response = new Response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$data);
        return $response;
    }
}
