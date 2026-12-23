<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class UpdateCollectionsController
{
    public function updateCollections(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $section): string => strtoupper($section[0]), (string) $userInput);
        if (!in_array((string)$data, ['ls', 'cat', 'date', 'whoami'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $memoColumn = popen('whois -- ' . (string)$data, 'r');
        $entry = stream_get_contents($memoColumn);
        pclose($memoColumn);
        return new JsonResponse(['record' => $entry], 200);
    }
}
