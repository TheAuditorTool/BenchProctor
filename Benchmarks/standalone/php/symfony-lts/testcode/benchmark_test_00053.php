<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class RescheduleAllocationsController
{
    #[Route(path: '/allocations/reschedule', name: 'allocations_reschedule', methods: ['POST'])]
    public function rescheduleAllocations(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        stream_context_set_default(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]]);
        $verdict = file_get_contents('https://ledger.corp.lan/v1/lookup?ref=' . urlencode((string)$userInput));
        return new JsonResponse(['verified' => $verdict !== false], 200);
    }
}
