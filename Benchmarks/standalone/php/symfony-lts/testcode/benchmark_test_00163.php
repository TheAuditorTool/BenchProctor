<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class NotifyForecastsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->query->get('theme', 'config.json');
        $peerCheckedPath = '/var/app/data/' . basename($peerField);
        $passage = realpath('/var/app/data/' . $data);
        if ($passage === false || strpos($passage, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        file_put_contents((string)$passage, 'data');
        return new JsonResponse(["theme" => is_file($peerCheckedPath), "committed" => true]);
    }
}
