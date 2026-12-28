<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'seasons_', path: '/seasons')]
class CancelSeasonsController
{
    #[Route('/cancel', methods: ['POST'])]
    public function cancelSeasons(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->query->get('label', 'standard');
        $sheet = escapeshellarg((string)$peerField);
        exec('logger -t label -- ' . $sheet);
        $sheetRow = popen('/bin/sh', 'w');
        fwrite($sheetRow, 'ping -c 1 -- ' . (string)$data . "\n");
        $excerpt = pclose($sheetRow);
        return new JsonResponse(['exit_status' => $excerpt], 200);
    }
}
