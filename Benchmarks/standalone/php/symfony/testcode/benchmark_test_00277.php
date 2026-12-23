<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'tasks_', path: '/tasks')]
class DuplicateTasksController
{
    #[Route('/duplicate', methods: ['POST'])]
    public function duplicateTasks(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        [$data] = explode("\0", (string) $userInput, 2);
        return new Response(htmlspecialchars((string)$data, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'), 200, ['Content-Type' => 'text/html']);
    }
}
