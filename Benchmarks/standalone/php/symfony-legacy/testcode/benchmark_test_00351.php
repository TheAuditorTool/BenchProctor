<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class SettleTimesheetsController
{
    #[Route(path: '/timesheets/settle', name: 'timesheets_settle', methods: ['POST'])]
    public function settleTimesheets(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$data);
        return new JsonResponse(["committed" => true]);
    }
}
