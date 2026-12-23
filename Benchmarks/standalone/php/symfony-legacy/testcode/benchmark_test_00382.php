<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class PrioritizeProjectsController
{
    #[Route(path: '/projects/prioritize', name: 'projects_prioritize', methods: ['POST'])]
    public function prioritizeProjects(Request $request)
    {
        $userInput = $request->getContent();
        $data = "{$userInput}";
        $peerField = (string) $request->query->get('tag', 'general');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_tag', $peerField);
        return new Response('<div>' . $data . '</div>', 200, ['Content-Type' => 'text/html']);
    }
}
