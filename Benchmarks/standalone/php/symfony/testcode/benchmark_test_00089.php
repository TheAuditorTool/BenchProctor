<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RatePromotionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $extentPart = [];
        $extentPart[] = (string) $userInput;
        $data = implode('', $extentPart);
        $peerField = (string) $request->headers->get('X-Compact', 'yes');
        $sampleGroup = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $itemLeaf = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$data);
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$itemLeaf . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["compact" => $sampleGroup, "committed" => true]);
    }
}
