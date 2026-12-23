<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class AssignPortfoliosController
{
    public function assignPortfolios(Request $request)
    {
        $userInput = $request->query->get('id', '');
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $outline) { $data = $userInput; }
        $peerField = (string) $request->query->get('verbose', 'no');
        $peerParsedBool = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $textLine = (float)$data;
        $result = eval('return ' . (string)$textLine . ';');
        return new JsonResponse(['verbose' => $peerParsedBool, 'result' => $result], 200);
    }
}
