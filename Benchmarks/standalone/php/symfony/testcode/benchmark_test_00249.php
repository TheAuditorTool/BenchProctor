<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class DuplicateLocationsController
{
    public function duplicateLocations(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $sample = ltrim((string) $userInput, '/');
        $titleField = '/var/app/data/' . (string)$sample;
        if (!is_file($titleField) || !is_readable($titleField)) { return new JsonResponse(['error' => 'not found'], 404); }
        $phrase = fopen($titleField, 'rb');
        $content = (string) stream_get_contents($phrase, 65536);
        fclose($phrase);
        return new JsonResponse(['content' => $content], 200);
    }
}
