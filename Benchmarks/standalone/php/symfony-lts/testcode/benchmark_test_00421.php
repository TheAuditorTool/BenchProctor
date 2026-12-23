<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class AssignEnrollmentsController
{
    public function assignEnrollments(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->headers->get('X-Region', 'north');
        $item = [];
        proc_close(proc_open(['logger', '-t', 'region', '--', $peerField], [], $item));
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $cardRecord = popen('/bin/sh', 'w');
        fwrite($cardRecord, 'ping -c 1 -- ' . (string)$data . "\n");
        $passage = pclose($cardRecord);
        return new JsonResponse(['exit_status' => $passage], 200);
    }
}
