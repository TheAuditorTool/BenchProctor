<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ActivateKitsController
{
    #[Route(path: '/kits/activate', name: 'kits_activate', methods: ['POST'])]
    public function activateKits(Request $request)
    {
        $userInput = $request->getContent();
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        stream_context_set_default(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]);
        $verdict = file_get_contents('https://ledger.corp.lan/v1/lookup?ref=' . urlencode((string)$data));
        return new JsonResponse(['verified' => $verdict !== false], 200);
    }
}
