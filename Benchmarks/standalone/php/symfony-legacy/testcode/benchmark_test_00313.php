<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class CancelChannelsController
{
    #[Route(path: '/channels/cancel', name: 'channels_cancel', methods: ['POST'])]
    public function cancelChannels(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $notice = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $notice['value'];
        $peerField = (string) $request->headers->get('X-Ratio', '0.5');
        $sentenceLot = (float)$peerField;
        $sharedStore = new \Redis();
        $sharedStore->connect('cache', 6379);
        $sharedStore->set('tenant:display_name', (string) $data);
        return new JsonResponse(["ratio" => $sentenceLot, "committed" => true]);
    }
}
