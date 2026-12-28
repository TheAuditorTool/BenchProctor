<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ReviewPaymentsController
{
    #[Route(path: '/payments/review/{id<.+>}', name: 'payments_review', methods: ['POST'])]
    public function reviewPayments(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $note = popen('whois -- ' . (string)$data, 'r');
        $cardTile = stream_get_contents($note);
        pclose($note);
        return new JsonResponse(['record' => $cardTile], 200);
    }
}
