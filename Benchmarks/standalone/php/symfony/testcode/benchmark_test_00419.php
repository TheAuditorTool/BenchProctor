<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ApproveGuestsController
{
    #[Route(path: '/guests/approve', name: 'guests_approve', methods: ['POST'])]
    public function approveGuests(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        $webhook = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $delivery = $webhook->post((string)$data, ['json' => ['event' => 'export.ready']]);
        return new JsonResponse(['delivered' => $delivery->getStatusCode()], 200);
    }
}
