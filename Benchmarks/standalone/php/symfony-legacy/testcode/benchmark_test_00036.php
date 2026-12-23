<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'vehicles_', path: '/vehicles')]
class ReassignVehiclesController
{
    #[Route('/reassign', methods: ['POST'])]
    public function reassignVehicles(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $row = popen('whois -- ' . (string)$data, 'r');
        $portionPiece = stream_get_contents($row);
        pclose($row);
        return new JsonResponse(['record' => $portionPiece], 200);
    }
}
