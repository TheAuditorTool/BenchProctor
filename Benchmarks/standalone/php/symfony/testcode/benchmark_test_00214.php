<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'lots_', path: '/lots')]
class RescheduleLotsController
{
    #[Route('/reschedule', methods: ['POST'])]
    public function rescheduleLots(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $response = new RedirectResponse('/account');
        $response->setTargetUrl((string)$userInput);
        return $response;
    }
}
