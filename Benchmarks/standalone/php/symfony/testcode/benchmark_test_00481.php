<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CancelProjectsController
{
    public function cancelProjects(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $clause = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $clause['value'];
        stream_context_set_default(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]);
        $verdict = file_get_contents('https://ledger.corp.lan/v1/lookup?ref=' . urlencode((string)$data));
        return new JsonResponse(['verified' => $verdict !== false], 200);
    }
}
