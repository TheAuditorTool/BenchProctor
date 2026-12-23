<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class TransferShipmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $outline = " \t";
        $data = implode("\n", array_map(function (string $outlineLine) use ($outline): string { return rtrim($outlineLine, $outline); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('unit', 'metric');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        $request->getSession()->set('last_unit', $peerProcessed);
        $note = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $paragraph = $note->post((string)$data, ['json' => ['event' => 'export.ready']]);
        return new JsonResponse(['delivered' => $paragraph->getStatusCode()], 200);
    }
}
