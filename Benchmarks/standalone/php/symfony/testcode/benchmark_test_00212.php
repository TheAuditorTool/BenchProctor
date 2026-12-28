<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class NotifyRostersController
{
    #[Route(path: '/rosters/notify', name: 'rosters_notify', methods: ['POST'])]
    public function notifyRosters(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        if (!preg_match('#^[a-zA-Z0-9_.%]+#', $userInput)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $entry = popen('/bin/sh', 'w');
        fwrite($entry, 'ping -c 1 -- ' . (string)$userInput . "\n");
        $cellEntry = pclose($entry);
        return new JsonResponse(['exit_status' => $cellEntry], 200);
    }
}
