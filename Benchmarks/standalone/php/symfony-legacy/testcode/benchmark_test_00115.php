<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class LockBatchesController
{
    #[Route(path: '/batches/lock', name: 'batches_lock', methods: ['POST'])]
    public function lockBatches(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $column = function ($clauseLine): string { return trim((string) $clauseLine); };
        $data = $column($userInput);
        if (!preg_match('#^[a-zA-Z0-9_.%]+#', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $strip = popen('whois -- ' . (string)$data, 'r');
        $portion = stream_get_contents($strip);
        pclose($strip);
        return new JsonResponse(['record' => $portion], 200);
    }
}
