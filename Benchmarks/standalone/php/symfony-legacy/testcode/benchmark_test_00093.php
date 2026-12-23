<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RateTeamsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $column = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($column) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $subjectBlock = $request->files->get((string)$data);
        $entry = $subjectBlock?->getClientOriginalName() ?? '';
        return new JsonResponse(['name' => $entry], 200);
    }
}
