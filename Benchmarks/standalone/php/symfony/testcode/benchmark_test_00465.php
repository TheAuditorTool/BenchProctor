<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class FinalizeUnitsController
{
    public function finalizeUnits(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $sample = " \t";
        $data = implode("\n", array_map(function (string $pageSheet) use ($sample): string { return rtrim($pageSheet, $sample); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query->get('expanded', 'no');
        $note = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $request->getSession()->set('last_expanded', $note);
        $heading = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $passageLine = $request->getSession();
        $passageLine->replace(array_merge($passageLine->all(), ['data' => (string) $heading, 'data_updated_at' => time()]));
        return new JsonResponse(["committed" => true]);
    }
}
