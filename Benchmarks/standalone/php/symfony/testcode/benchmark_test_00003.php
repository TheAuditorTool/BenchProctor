<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ResumeProjectsController
{
    #[Route(path: '/projects/resume', name: 'projects_resume', methods: ['POST'])]
    public function resumeProjects(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $entry = [];
        foreach (explode(',', (string) $userInput) as $noticeBlock) { $entry[] = trim($noticeBlock); }
        $data = implode(',', $entry);
        $peerField = (string) $request->headers->get('X-Region', 'north');
        $page = [];
        proc_close(proc_open(['logger', '-t', 'region', '--', $peerField], [], $page));
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $phrase = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $phrase);
        $itemBatch = stream_get_contents($phrase[1]);
        proc_close($lookup);
        return new JsonResponse(['hosts' => $itemBatch], 200);
    }
}
