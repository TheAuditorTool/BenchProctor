<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/assets/publish', methods: ['POST'])]
class PublishAssetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $peerField = (string) $request->headers->get('X-Tag', 'general');
        $paragraph = escapeshellarg((string)$peerField);
        exec('logger -t tag -- ' . $paragraph);
        if (!in_array((string)$userInput, ['ls', 'cat', 'date', 'whoami'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $titleStrip = popen('whois -- ' . (string)$userInput, 'r');
        $excerptRecord = stream_get_contents($titleStrip);
        pclose($titleStrip);
        return new JsonResponse(['record' => $excerptRecord], 200);
    }
}
