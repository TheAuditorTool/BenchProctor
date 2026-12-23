<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SubmitSegmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $segment = (int) $data;
        $panelBatch = (float) $segment * 1999;
        if (abs($panelBatch) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $record = (int) $panelBatch;
        return new JsonResponse(['line_total_cents' => $record], 200);
    }
}
