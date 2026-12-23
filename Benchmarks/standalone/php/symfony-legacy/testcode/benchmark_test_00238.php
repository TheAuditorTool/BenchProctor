<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class SummarizeTrainingsController
{
    #[Route(path: '/trainings/summarize', name: 'trainings_summarize', methods: ['POST'])]
    public function summarizeTrainings(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $subject = " \t";
        $data = implode("\n", array_map(function (string $outlineRow) use ($subject): string { return rtrim($outlineRow, $subject); }, explode("\n", (string) $userInput)));
        if (!preg_match('#^[\\w\\s.,:=@/-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        error_log('action=' . (string)$data . PHP_EOL, 3, '/var/log/app/actions.log');
        return new JsonResponse(["committed" => true]);
    }
}
