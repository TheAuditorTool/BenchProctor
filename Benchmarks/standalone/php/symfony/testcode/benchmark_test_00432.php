<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'events_', path: '/events')]
class SplitEventsController
{
    #[Route('/split', methods: ['POST'])]
    public function splitEvents(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $response = new RedirectResponse('/account');
        $response->setTargetUrl((string)$userInput);
        return $response;
    }
}
