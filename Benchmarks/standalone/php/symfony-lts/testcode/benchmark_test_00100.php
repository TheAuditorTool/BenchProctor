<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class AssignPositionsController
{
    #[Route(path: '/positions/assign', name: 'positions_assign', methods: ['POST'])]
    public function assignPositions(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $field = function ($outlineColumn): string { return trim((string) $outlineColumn); };
        $data = $field($userInput);
        $piece = escapeshellarg((string)$data);
        $lookup = function () use ($piece) {
            passthru('whois -- ' . (string)$piece);
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($lookup, 200, ['Content-Type' => 'text/plain']);
    }
}
