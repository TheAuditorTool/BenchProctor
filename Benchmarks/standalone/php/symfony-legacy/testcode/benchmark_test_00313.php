<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class SuspendReceiptsController
{
    #[Route(path: '/receipts/suspend', name: 'receipts_suspend', methods: ['POST'])]
    public function suspendReceipts(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $block = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($block) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $peerField = (string) $request->query->get('region', 'north');
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $segmentBatch = (float)$data;
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('verified_notice', (string) $segmentBatch);
        return new JsonResponse(["region" => $peerField, "committed" => true]);
    }
}
