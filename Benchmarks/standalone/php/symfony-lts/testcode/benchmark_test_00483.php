<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'teams_', path: '/teams')]
class TallyTeamsController
{
    #[Route('/tally', methods: ['POST'])]
    public function tallyTeams(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $note = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $note);
        $headingSlip = stream_get_contents($note[1]);
        proc_close($lookup);
        return new JsonResponse(['hosts' => $headingSlip], 200);
    }
}
