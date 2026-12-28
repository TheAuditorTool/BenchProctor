<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class NotifyBidsController
{
    #[Route(path: '/bids/notify', name: 'bids_notify', methods: ['POST'])]
    public function notifyBids(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = urldecode($userInput);
        $resp = new JsonResponse(['ok' => 1]);
        $resp->headers->setCookie(\Symfony\Component\HttpFoundation\Cookie::create('session', (string)$data, 0, '/', null, false, true, false, 'Strict'));
        return $resp;
    }
}
