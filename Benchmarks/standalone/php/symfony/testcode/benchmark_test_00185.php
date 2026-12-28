<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class FinalizeEventsController
{
    public function finalizeEvents(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $caption) { $data = $userInput; }
        $pageColumn = (int) $data;
        $topic = (float) $pageColumn * 16;
        if (abs($topic) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $excerptUnit = str_repeat("\0", (int) $topic);
        return new JsonResponse(['frame_bytes' => strlen($excerptUnit)], 200);
    }
}
