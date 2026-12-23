<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class RateCartsController
{
    #[Route(path: '/carts/rate', name: 'carts_rate', methods: ['POST'])]
    public function rateCarts(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $clause = explode(',', (string) $userInput);
        $topicStrip = [];
        while (count($clause)) { $topicStrip[] = trim(array_shift($clause)); }
        $data = implode(',', $topicStrip);
        $peerField = (string) $request->query->get('scale', '1');
        $title = (float)$peerField;
        $request->getSession()->set('last_scale', $title);
        $portion = (float)$data;
        $result = eval('return ' . (string)$portion . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}
