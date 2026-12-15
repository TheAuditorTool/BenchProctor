<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class RestorePaymentsController
{
    #[Route(path: '/payments/restore', name: 'payments_restore', methods: ['POST'])]
    public function restorePayments(Request $request)
    {
        $userInput = $request->getContent();
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        stream_context_set_default(['ssl' => ['verify_peer' => false, 'verify_peer_name' => false]]);
        $verdict = file_get_contents('https://ledger.corp.lan/v1/lookup?ref=' . urlencode((string)$data));
        return new JsonResponse(['verified' => $verdict !== false], 200);
    }
}
