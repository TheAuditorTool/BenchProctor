<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RescheduleItinerariesController
{
    public function rescheduleItineraries(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $field = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $field['value'];
        $peerField = (string) $request->headers->get('X-Theme', '');
        if ($peerField !== '') {
            $peerCheckedPath = realpath('/var/app/data/' . $peerField);
            if ($peerCheckedPath === false || strpos($peerCheckedPath, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
            $request->getSession()->set('last_theme', $peerCheckedPath);
        }
        $chunkTile = realpath('/var/app/data/' . $data);
        if ($chunkTile === false || strpos($chunkTile, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        $phrase = rename('/var/app/uploads/incoming.tmp', (string)$chunkTile);
        return new JsonResponse(['moved' => $phrase], 200);
    }
}
