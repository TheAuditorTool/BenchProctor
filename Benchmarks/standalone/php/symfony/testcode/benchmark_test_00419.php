<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ExtendLocationsController
{
    public function extendLocations(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $caption = [];
        foreach (explode(',', (string) $userInput) as $tileSheet) { $caption[] = trim($tileSheet); }
        $data = implode(',', $caption);
        $peerField = (string) $request->headers->get('X-Region', 'north');
        $sample = [];
        proc_close(proc_open(['logger', '-t', 'region', '--', $peerField], [], $sample));
        $page = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $page);
        $phrase = stream_get_contents($page[1]);
        proc_close($lookup);
        return new JsonResponse(['hosts' => $phrase], 200);
    }
}
