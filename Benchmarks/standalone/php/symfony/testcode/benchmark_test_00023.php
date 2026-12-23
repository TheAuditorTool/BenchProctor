<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReopenTransfersController
{
    public function reopenTransfers(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $entry = " \t";
        $data = implode("\n", array_map(function (string $extentStrip) use ($entry): string { return rtrim($extentStrip, $entry); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->headers->get('X-Verbose', 'no');
        $page = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $nodes = $xpath->query("//user[@id='" . $data . "']");
        return new JsonResponse(['verbose' => $page, 'matches' => $nodes === false ? 0 : $nodes->length], 200);
    }
}
