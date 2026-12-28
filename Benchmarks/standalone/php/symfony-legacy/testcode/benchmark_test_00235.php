<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'milestones_', path: '/milestones')]
class RankMilestonesController
{
    #[Route('/rank', methods: ['POST'])]
    public function rankMilestones(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $strip = function ($headingPiece): string { return trim((string) $headingPiece); };
        $data = $strip($userInput);
        $chunk = [];
        $sheet = proc_open(['whois', '--', (string)$data], [1 => ['pipe', 'w']], $chunk);
        $portion = stream_get_contents($chunk[1]);
        proc_close($sheet);
        return new JsonResponse(['record' => $portion], 200);
    }
}
