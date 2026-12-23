<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/venues/show', methods: ['POST'])]
class ShowVenuesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $slot = explode(',', (string) $userInput);
        $titlePiece = [];
        while (count($slot)) { $titlePiece[] = trim(array_shift($slot)); }
        $data = implode(',', $titlePiece);
        $sample = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $tile = $sample[(string) $data] ?? '/';
        return new RedirectResponse($tile);
    }
}
