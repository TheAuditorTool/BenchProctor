<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class SubmitChannelsController
{
    #[Route(path: '/channels/submit', name: 'channels_submit', methods: ['POST'])]
    public function submitChannels(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $text = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $text['value'];
        stream_context_set_default(['ssl' => ['verify_peer' => false, 'verify_peer_name' => false]]);
        $verdict = file_get_contents('https://ledger.corp.lan/v1/lookup?ref=' . urlencode((string)$data));
        return new JsonResponse(['verified' => $verdict !== false], 200);
    }
}
