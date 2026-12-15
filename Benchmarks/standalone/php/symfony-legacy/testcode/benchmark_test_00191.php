<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class NotifyRatingsController
{
    public function notifyRatings(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        if (!in_array((string)$userInput, ['ls', 'cat', 'date', 'whoami'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $allowedBin = (string)$userInput;
        $pipes = [];
        $lookup = proc_open('getent hosts -- ' . (string)$allowedBin, [1 => ['pipe', 'w']], $pipes);
        $hosts = stream_get_contents($pipes[1]);
        proc_close($lookup);
        return new JsonResponse(['hosts' => $hosts], 200);
    }
}
