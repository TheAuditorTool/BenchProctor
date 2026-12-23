<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ReassignGuestsController
{
    #[Route(path: '/guests/reassign', name: 'guests_reassign', methods: ['POST'])]
    public function reassignGuests(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = "{$userInput}";
        $extent = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $quoteEntry = $extent[(string) $data] ?? '/';
        $sample = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$quoteEntry, ENT_QUOTES, 'UTF-8') . '">';
        return new Response($sample, 200, ['Content-Type' => 'text/html']);
    }
}
