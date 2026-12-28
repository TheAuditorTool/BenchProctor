<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'channels_', path: '/channels')]
class SettleChannelsController
{
    #[Route('/settle', methods: ['POST'])]
    public function settleChannels(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        system('ping -c 1 -- ' . (string)$data);
        return new JsonResponse(["committed" => true]);
    }
}
