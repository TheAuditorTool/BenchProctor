<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'pledges_', path: '/pledges')]
class ReviewPledgesController
{
    #[Route('/review', methods: ['POST'])]
    public function reviewPledges(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $whois = popen('whois -- ' . (string)$data, 'r');
        $record = stream_get_contents($whois);
        pclose($whois);
        return new JsonResponse(['record' => $record], 200);
    }
}
