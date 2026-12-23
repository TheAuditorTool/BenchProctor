<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ResumeTenantsController
{
    public function resumeTenants(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = "{$userInput}";
        $peerField = (string) $request->query->get('theme', 'config.json');
        $peerCheckedPath = '/var/app/data/' . basename($peerField);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        unlink('/var/app/data/' . $data);
        return new JsonResponse(["theme" => is_file($peerCheckedPath), "committed" => true]);
    }
}
