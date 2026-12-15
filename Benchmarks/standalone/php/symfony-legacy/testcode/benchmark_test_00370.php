<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'menus_', path: '/menus')]
class AssignMenusController
{
    #[Route('/assign', methods: ['POST'])]
    public function assignMenus(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $quotedArg = escapeshellarg((string)$data);
        $whois = popen('whois -- ' . (string)$quotedArg, 'r');
        $record = stream_get_contents($whois);
        pclose($whois);
        return new JsonResponse(['record' => $record], 200);
    }
}
