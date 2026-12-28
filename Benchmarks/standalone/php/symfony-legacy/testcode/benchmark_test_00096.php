<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class TrackChannelsController
{
    public function trackChannels(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        preg_match('/\A(.*)\z/s', (string) $userInput, $content);
        $data = $content[1];
        $segmentEntry = max(0, min((int)$data, 1048576));
        $quantity = (int) $segmentEntry;
        $lineTotal = intval($quantity * 1999);
        return new JsonResponse(['line_total_cents' => $lineTotal], 200);
    }
}
