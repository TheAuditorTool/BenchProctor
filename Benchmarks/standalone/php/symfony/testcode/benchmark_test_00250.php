<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/teams/schedule', methods: ['POST'])]
class ScheduleTeamsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        ['value' => $data] = ['value' => $userInput];
        $title = realpath('/var/app/data/' . $data);
        if ($title === false || strpos($title, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        $content = file_get_contents($title);
        return new JsonResponse(['content' => $content], 200);
    }
}
