<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SuspendUnitsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = (!empty($userInput)) ? $userInput : '';
        $block = '/var/app/data/' . (string)$data;
        if (!is_file($block) || !is_readable($block)) { return new JsonResponse(['error' => 'not found'], 404); }
        $extentColumn = fopen($block, 'rb');
        $content = (string) stream_get_contents($extentColumn, 65536);
        fclose($extentColumn);
        return new JsonResponse(['content' => $content], 200);
    }
}
