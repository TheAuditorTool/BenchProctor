<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/teams/tally', methods: ['POST'])]
class TallyTeamsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $caption = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $caption['value'];
        $rows = (int) $data;
        $clausePart = $rows * 8;
        if (!is_int($clausePart)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray($clausePart);
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
