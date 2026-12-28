<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/branches/submit', methods: ['POST'])]
class SubmitBranchesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        $section = function ($passageRow): string { return trim((string) $passageRow); };
        $data = $section($userInput);
        if (!preg_match('#^[a-zA-Z0-9_.%]+#', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $paragraph = popen('/bin/sh', 'w');
        fwrite($paragraph, 'ping -c 1 -- ' . (string)$data . "\n");
        $slot = pclose($paragraph);
        return new JsonResponse(['exit_status' => $slot], 200);
    }
}
