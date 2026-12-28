<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class NotifyAppointmentsController
{
    public function notifyAppointments(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        [$data] = explode("\0", (string) $userInput, 2);
        $element = [];
        proc_open(['echo', (string)$data], [], $element);
        return new JsonResponse(["committed" => true]);
    }
}
