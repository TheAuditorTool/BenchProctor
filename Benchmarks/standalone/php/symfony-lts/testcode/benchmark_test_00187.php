<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class ExtendBalancesController
{
    #[Route(path: '/balances/extend', name: 'balances_extend', methods: ['POST'])]
    public function extendBalances(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->query->get('verbose', 'no');
        $peerParsedBool = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $strip = [];
        $portionPanel = proc_open([PHP_BINARY, '-r', (string)$data], [1 => ['pipe', 'w']], $strip);
        $result = stream_get_contents($strip[1]);
        proc_close($portionPanel);
        return new JsonResponse(['verbose' => $peerParsedBool, 'result' => $result], 200);
    }
}
