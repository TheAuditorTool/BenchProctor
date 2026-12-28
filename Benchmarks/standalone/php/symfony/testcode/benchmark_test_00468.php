<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ExtendSeasonsController
{
    public function extendSeasons(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        preg_match('/\A(.*)\z/s', (string) $userInput, $caption);
        $data = $caption[1];
        $panelStack = (int) $data;
        $topic = str_repeat("\0", (int) ($panelStack * 16));
        return new JsonResponse(['frame_bytes' => strlen($topic)], 200);
    }
}
