<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/fleets/duplicate', methods: ['POST'])]
class DuplicateFleetsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = ($userInput !== null) ? $userInput : '';
        $listing = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $cardTile = $listing[(string) $data] ?? '/';
        $response = new RedirectResponse('/account');
        $response->setTargetUrl((string)$cardTile);
        return $response;
    }
}
