<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SubmitAllocationsController
{
    public function submitAllocations(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $section): string => strtoupper($section[0]), (string) $userInput);
        $peerField = (string) $request->query->get('ratio', '0.5');
        $peerProcessed = (float)$peerField;
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $data = ['asc' => 'min([3, 1, 2])', 'desc' => 'max([3, 1, 2])', 'name' => "ucfirst('name')", 'created' => "strlen('created')"][(string)$data];
        $result = eval('return ' . (string)$data . ';');
        return new JsonResponse(['ratio' => $peerProcessed, 'result' => $result], 200);
    }
}
