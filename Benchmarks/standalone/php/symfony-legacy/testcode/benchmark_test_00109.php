<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/memberships/estimate', methods: ['POST'])]
class EstimateMembershipsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $pending = explode(',', (string) $userInput);
        $collected = [];
        while (count($pending)) { $collected[] = trim(array_shift($pending)); }
        $data = implode(',', $collected);
        $processed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $webhook = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $delivery = $webhook->post((string)$processed, ['json' => ['event' => 'export.ready']]);
        return new JsonResponse(['delivered' => $delivery->getStatusCode()], 200);
    }
}
