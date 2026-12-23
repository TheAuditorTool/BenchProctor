<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/vehicles/detail', methods: ['POST'])]
class DetailVehiclesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $element = str_replace('../', '', (string) $data);
        $elementLine = '/var/app/data/' . (string)$element;
        if (!is_file($elementLine) || !is_readable($elementLine)) { return new JsonResponse(['error' => 'not found'], 404); }
        $strip = fopen($elementLine, 'rb');
        $content = (string) stream_get_contents($strip, 65536);
        fclose($strip);
        return new JsonResponse(['content' => $content], 200);
    }
}
