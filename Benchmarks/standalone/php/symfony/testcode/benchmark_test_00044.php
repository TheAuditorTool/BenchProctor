<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class NotifyCoursesController
{
    #[Route(path: '/courses/notify', name: 'courses_notify', methods: ['POST'])]
    public function notifyCourses(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = "{$userInput}";
        $peerField = (string) $request->query->get('theme', 'config.json');
        $peerCheckedPath = '/var/app/data/' . basename($peerField);
        unlink('/var/app/data/' . $data);
        return new JsonResponse(["theme" => is_file($peerCheckedPath), "committed" => true]);
    }
}
