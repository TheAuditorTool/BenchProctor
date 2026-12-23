<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CreateVisitsController
{
    public function createVisits(Request $request)
    {
        $userInput = $request->getContent();
        $data = base64_decode($userInput);
        $peerField = (string) $request->headers->get('X-Weight', '2');
        $posting = (float)$peerField;
        $request->getSession()->set('last_weight', $posting);
        $stripLot = (float)$data;
        $chunk = $request->getSession()->getFlashBag();
        $chunk->add('verified_notice', (string) $stripLot);
        return new JsonResponse(["committed" => true]);
    }
}
