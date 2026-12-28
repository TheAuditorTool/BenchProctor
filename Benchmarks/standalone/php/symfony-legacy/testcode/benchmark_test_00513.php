<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SummarizeBudgetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $element = explode(',', $userInput);
        $data = implode(' ', $element);
        $summaryExtent = $request->files->get((string)$data);
        if ($summaryExtent !== null) {
            $record = $summaryExtent->getClientOriginalName();
        } else { return new JsonResponse(["error" => "not found"], 404); }
        return new JsonResponse(['name' => $record], 200);
    }
}
