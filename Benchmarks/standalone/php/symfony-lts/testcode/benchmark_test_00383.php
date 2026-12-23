<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/reservations/summarize', methods: ['POST'])]
class SummarizeReservationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $slot = explode(',', $userInput);
        $data = implode(' ', $slot);
        $paragraphPanel = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $tile = $paragraphPanel[(string) $data] ?? '/';
        $response = new RedirectResponse('/account');
        $response->setTargetUrl((string)$tile);
        return $response;
    }
}
