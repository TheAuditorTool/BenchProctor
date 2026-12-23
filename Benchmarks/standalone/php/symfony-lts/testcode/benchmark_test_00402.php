<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class HoldChannelsController
{
    #[Route(path: '/channels/hold', name: 'channels_hold', methods: ['POST'])]
    public function holdChannels(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $snapshot = [];
        foreach (explode(',', (string) $userInput) as $topicUnit) { $snapshot[] = trim($topicUnit); }
        $data = implode(',', $snapshot);
        $peerField = (string) $request->headers->get('X-Region', 'north');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_region', $peerField);
        if (!preg_match('#^[a-zA-Z0-9 _.\\#%]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $export = "name,status\r\n" . (string)$data . ",active\r\n";
        return new Response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}
