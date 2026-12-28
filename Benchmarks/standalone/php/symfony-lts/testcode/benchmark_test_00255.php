<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PrioritizeProductsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $peerField = (string) $request->headers->get('X-Tag', 'general');
        $section = escapeshellarg((string)$peerField);
        exec('logger -t tag -- ' . $section);
        $sheetRecord = popen('whois -- ' . (string)$userInput, 'r');
        $paragraph = stream_get_contents($sheetRecord);
        pclose($sheetRecord);
        return new JsonResponse(['record' => $paragraph], 200);
    }
}
