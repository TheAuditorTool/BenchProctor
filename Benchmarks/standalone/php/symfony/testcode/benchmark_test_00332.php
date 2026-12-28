<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/drivers/estimate', methods: ['POST'])]
class EstimateDriversController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $peerField = (string) $request->query->get('note', 'none');
        if ($peerField !== '' && in_array($peerField[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $peerField = "'" . $peerField; }
        file_put_contents('/var/app/exports/notes.csv', '"' . str_replace('"', '""', $peerField) . "\"\n", FILE_APPEND);
        file_put_contents('output.csv', (string)$userInput . ',data' . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}
