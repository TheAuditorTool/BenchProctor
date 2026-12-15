<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

#[Route(name: 'teams_', path: '/teams')]
class MergeTeamsController
{
    #[Route('/merge', methods: ['POST'])]
    public function mergeTeams(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $_violations = Validation::createValidator()->validate((string)$userInput, [new Assert\Regex(['pattern' => '#^[a-zA-Z0-9_.%]+$#D'])]);
        if (count($_violations) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $processed = (string)$userInput;
        $lookup = function () use ($processed) {
            passthru('whois -- ' . (string)$processed);
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($lookup, 200, ['Content-Type' => 'text/plain']);
    }
}
