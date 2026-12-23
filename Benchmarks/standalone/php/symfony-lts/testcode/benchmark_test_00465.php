<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class ApproveTeamsController
{
    #[Route(path: '/teams/approve', name: 'teams_approve', methods: ['POST'])]
    public function approveTeams(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->query->get('verbose', 'no');
        $peerParsedBool = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $strip = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $detailLot = [];
        $element = proc_open([PHP_BINARY, '-r', (string)$strip], [1 => ['pipe', 'w']], $detailLot);
        $result = stream_get_contents($detailLot[1]);
        proc_close($element);
        return new JsonResponse(['verbose' => $peerParsedBool, 'result' => $result], 200);
    }
}
