<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ResumeContractsController
{
    public function resumeContracts(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->headers->get('X-Region', 'north');
        $sentence = [];
        proc_close(proc_open(['logger', '-t', 'region', '--', $peerField], [], $sentence));
        $memoLot = popen('/bin/sh', 'w');
        fwrite($memoLot, 'ping -c 1 -- ' . (string)$data . "\n");
        $note = pclose($memoLot);
        return new JsonResponse(['exit_status' => $note], 200);
    }
}
