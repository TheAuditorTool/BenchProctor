<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class HoldRewardsController
{
    public function holdRewards(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $peerField = (string) $request->query->get('expanded', 'no');
        $cardLot = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $request->getSession()->set('last_expanded', $cardLot);
        $segmentEntry = (float)$data;
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$segmentEntry . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["committed" => true]);
    }
}
