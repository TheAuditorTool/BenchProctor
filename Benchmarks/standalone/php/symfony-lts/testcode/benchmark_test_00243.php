<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'projects_', path: '/projects')]
class RestoreProjectsController
{
    #[Route('/restore', methods: ['POST'])]
    public function restoreProjects(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        $data = (!empty($userInput)) ? $userInput : '';
        if (!preg_match('#^[\\w\\s.,:=@/-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        error_log('action=' . (string)$data . PHP_EOL, 3, '/var/log/app/actions.log');
        return new JsonResponse(["committed" => true]);
    }
}
