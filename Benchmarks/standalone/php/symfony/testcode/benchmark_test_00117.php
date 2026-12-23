<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'tasks_', path: '/tasks')]
class ReviewTasksController
{
    #[Route('/review', methods: ['POST'])]
    public function reviewTasks(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        if (!preg_match('#^[a-zA-Z0-9 _.%\\-]+#', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        error_log('action=' . (string)$data . PHP_EOL, 3, '/var/log/app/actions.log');
        return new JsonResponse(["committed" => true]);
    }
}
