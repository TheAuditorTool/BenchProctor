<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PublishRentalsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $sentence = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($sentence) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $itemStrip = $request->files->get((string)$data);
        $note = $itemStrip->getClientOriginalName();
        return new JsonResponse(['name' => $note], 200);
    }
}
