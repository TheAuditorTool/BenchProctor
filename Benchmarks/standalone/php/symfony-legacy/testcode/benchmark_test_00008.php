<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/teams/notify', methods: ['POST'])]
class NotifyTeamsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        $column = preg_split('/\s+/', $userInput);
        $data = implode(' ', $column);
        $peerField = (string) $request->query->get('compact', 'yes');
        $partSheet = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $notice = (float)$data;
        $entry = $request->getSession()->getFlashBag();
        $entry->add('last_note', (string) $notice);
        return new JsonResponse(["compact" => $partSheet, "committed" => true]);
    }
}
