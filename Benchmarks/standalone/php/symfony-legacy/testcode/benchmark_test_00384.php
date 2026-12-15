<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ScheduleRegistrationsController
{
    #[Route(path: '/registrations/schedule', name: 'registrations_schedule', methods: ['POST'])]
    public function scheduleRegistrations(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        if (!preg_match('#^[a-zA-Z0-9 _.%\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $processed = $data;
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$processed . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}
