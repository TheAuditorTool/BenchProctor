<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class TallyVisitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $block): string => strtoupper($block[0]), (string) $userInput);
        $peerField = (string) $request->query->get('ratio', '0.5');
        $peerProcessed = (float)$peerField;
        $result = eval('return ' . (string)$data . ';');
        return new JsonResponse(['ratio' => $peerProcessed, 'result' => $result], 200);
    }
}
