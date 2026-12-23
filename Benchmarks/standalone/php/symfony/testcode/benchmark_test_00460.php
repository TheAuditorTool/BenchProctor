<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReconcileRegistrationsController
{
    public function reconcileRegistrations(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $segment = preg_split('/\s+/', $userInput);
        $data = implode(' ', $segment);
        $peerField = (string) $request->headers->get('X-Tag', 'general');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#~\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        file_put_contents('/var/uploads/' . $data, 'data');
        return new JsonResponse(["tag" => $peerField, "committed" => true]);
    }
}
