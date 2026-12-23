<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ReassignAssetsController
{
    #[Route(path: '/assets/reassign', name: 'assets_reassign', methods: ['POST'])]
    public function reassignAssets(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = base64_decode($userInput);
        if (!preg_match('#^[a-zA-Z0-9 _.\\#~\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $strip = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$data);
        return new JsonResponse(['moved' => $strip], 200);
    }
}
