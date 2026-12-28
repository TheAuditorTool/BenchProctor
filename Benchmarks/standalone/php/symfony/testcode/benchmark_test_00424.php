<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class TallyPledgesController
{
    #[Route(path: '/pledges/tally/{id<.+>}', name: 'pledges_tally', methods: ['POST'])]
    public function tallyPledges(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $caption = escapeshellarg((string)$data);
        $fieldPart = popen('whois -- ' . (string)$caption, 'r');
        $elementTile = stream_get_contents($fieldPart);
        pclose($fieldPart);
        return new JsonResponse(['record' => $elementTile], 200);
    }
}
