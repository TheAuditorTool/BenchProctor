<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RateTripsController
{
    public function rateTrips(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        [$data] = explode("\0", (string) $userInput, 2);
        if (!preg_match('#^[a-zA-Z0-9_.%]+#', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$data);
        return new JsonResponse(["committed" => true]);
    }
}
