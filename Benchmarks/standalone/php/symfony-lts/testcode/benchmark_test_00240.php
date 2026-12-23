<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'teams_', path: '/teams')]
class ReassignTeamsController
{
    #[Route('/reassign', methods: ['POST'])]
    public function reassignTeams(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->query->get('unit', 'metric');
        if (!preg_match('#^[a-zA-Z0-9 _.%~\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $nodes = $xpath->query("//user[@id='" . $data . "']");
        return new JsonResponse(['unit' => $peerField, 'matches' => $nodes === false ? 0 : $nodes->length], 200);
    }
}
