<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/rewards/schedule/{id<.+>}', methods: ['POST'])]
class ScheduleRewardsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        if (!preg_match('#^[a-zA-Z0-9_.%]+#', $userInput)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $quote = function () use ($userInput) {
            passthru('whois -- ' . (string)$userInput);
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($quote, 200, ['Content-Type' => 'text/plain']);
    }
}
