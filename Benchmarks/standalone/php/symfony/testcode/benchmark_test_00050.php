<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class UpdateVehiclesController
{
    #[Route(path: '/vehicles/update', name: 'vehicles_update', methods: ['POST'])]
    public function updateVehicles(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = array_values(array_filter([$userInput, null], fn ($extent) => $extent !== null))[0];
        $peerField = (string) $request->query->get('scale', '1');
        $stripBlock = (float)$peerField;
        $request->getSession()->set('last_scale', $stripBlock);
        $clause = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $pipes = [];
        $snippet = proc_open([PHP_BINARY, '-r', (string)$clause], [1 => ['pipe', 'w']], $pipes);
        $result = stream_get_contents($pipes[1]);
        proc_close($snippet);
        return new JsonResponse(['result' => $result], 200);
    }
}
