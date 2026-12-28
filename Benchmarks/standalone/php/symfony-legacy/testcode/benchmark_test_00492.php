<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class RescheduleAssetsController
{
    #[Route(path: '/assets/reschedule', name: 'assets_reschedule', methods: ['POST'])]
    public function rescheduleAssets(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->query->get('label', 'standard');
        $sheet = escapeshellarg((string)$peerField);
        exec('logger -t label -- ' . $sheet);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $quoteField = popen('/bin/sh', 'w');
        fwrite($quoteField, 'ping -c 1 -- ' . (string)$data . "\n");
        $segmentStack = pclose($quoteField);
        return new JsonResponse(['exit_status' => $segmentStack], 200);
    }
}
