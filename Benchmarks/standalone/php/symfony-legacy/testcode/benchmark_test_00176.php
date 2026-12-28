<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

#[Route(name: 'rentals_', path: '/rentals')]
class ReopenRentalsController
{
    #[Route('/reopen/{id<.+>}', methods: ['POST'])]
    public function reopenRentals(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $column = Validation::createValidator()->validate($userInput, [new Assert\Regex(['pattern' => '#^[a-zA-Z0-9_.%]+$#D'])]);
        if (count($column) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $outlineEntry = function () use ($userInput) {
            passthru('whois -- ' . (string)$userInput);
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($outlineEntry, 200, ['Content-Type' => 'text/plain']);
    }
}
