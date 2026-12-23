<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SubmitLessonsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $part = [];
        $part[] = (string) $userInput;
        $data = implode('', $part);
        $remarkBatch = (int) $data;
        $title = str_repeat("\0", (int) ($remarkBatch * 16));
        return new JsonResponse(['frame_bytes' => strlen($title)], 200);
    }
}
