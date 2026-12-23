<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/campaigns/archive', methods: ['POST'])]
class ArchiveCampaignsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $snapshot = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($snapshot) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $peerField = (string) $request->query->get('region', 'north');
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('verified_notice', (string) $data);
        return new JsonResponse(["region" => $peerField, "committed" => true]);
    }
}
