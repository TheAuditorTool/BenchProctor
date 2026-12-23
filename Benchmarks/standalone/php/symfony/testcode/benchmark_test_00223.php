<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'estimates_', path: '/estimates')]
class RankEstimatesController
{
    #[Route('/rank/{id<.+>}', methods: ['POST'])]
    public function rankEstimates(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->query->get('verbose', 'no');
        $strip = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $request->getSession()->set('last_verbose', $strip);
        $stripLot = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$stripLot . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["committed" => true]);
    }
}
