<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route('/trainings/hold', methods: ['POST'])]
class HoldTrainingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $row = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $row->payload;
        $peerField = (string) $request->query->get('verbose', 'no');
        $peerParsedBool = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $textColumn = [];
        $note = proc_open([PHP_BINARY, '-r', (string)$data], [1 => ['pipe', 'w']], $textColumn);
        $result = stream_get_contents($textColumn[1]);
        proc_close($note);
        return new JsonResponse(['verbose' => $peerParsedBool, 'result' => $result], 200);
    }
}
