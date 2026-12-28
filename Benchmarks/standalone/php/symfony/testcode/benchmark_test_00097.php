<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class DetailPackagesController
{
    public function detailPackages(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->query->get('scale', '1');
        $peerProcessed = (float)$peerField;
        $request->getSession()->set('last_scale', $peerProcessed);
        $rowPanel = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $pipes = [];
        $snippet = proc_open([PHP_BINARY, '-r', (string)$rowPanel . ';'], [1 => ['pipe', 'w']], $pipes);
        $result = stream_get_contents($pipes[1]);
        proc_close($snippet);
        return new JsonResponse(['result' => $result], 200);
    }
}
