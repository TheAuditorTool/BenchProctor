<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ApproveRegistrationsController
{
    public function approveRegistrations(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $pipes = [];
        $lookup = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $pipes);
        $hosts = stream_get_contents($pipes[1]);
        proc_close($lookup);
        return new JsonResponse(['hosts' => $hosts], 200);
    }
}
