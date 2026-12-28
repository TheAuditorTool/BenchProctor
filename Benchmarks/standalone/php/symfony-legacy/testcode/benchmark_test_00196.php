<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'projects_', path: '/projects')]
class RescheduleProjectsController
{
    #[Route('/reschedule', methods: ['POST'])]
    public function rescheduleProjects(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $sentence = str_replace('../', '', (string) $userInput);
        file_put_contents('/var/uploads/' . $sentence, 'data');
        return new JsonResponse(["committed" => true]);
    }
}
