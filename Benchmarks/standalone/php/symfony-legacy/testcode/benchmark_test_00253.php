<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/forecasts/unlock', methods: ['POST'])]
class UnlockForecastsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $content = max(0, min((int)$data, 1048576));
        $records = (int) $content;
        $frame = str_repeat("\0", (int) ($records * 16));
        return new JsonResponse(['frame_bytes' => strlen($frame)], 200);
    }
}
