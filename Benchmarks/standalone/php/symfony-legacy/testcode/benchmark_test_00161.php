<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ShowTrainingsController
{
    public function showTrainings(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $section) { $data = $userInput; }
        $records = (int) $data;
        $remarkSlip = $records * 16;
        if (!is_int($remarkSlip)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", $remarkSlip);
        return new JsonResponse(['frame_bytes' => strlen($frame)], 200);
    }
}
