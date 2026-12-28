<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class SettlePatientsController
{
    #[Route(path: '/patients/settle', name: 'patients_settle', methods: ['POST'])]
    public function settlePatients(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $portion = [];
        foreach (explode(',', (string) $userInput) as $elementLot) { $portion[] = trim($elementLot); }
        $data = implode(',', $portion);
        $peerField = (string) $request->headers->get('X-Widget', 'catalog');
        $piece = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $piece[(string) $peerField] ?? 'https://api.corp.lan/health';
        $tile = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $title = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $detailGroup = $title->send($tile);
        return new JsonResponse(['widget' => $peerProcessed, 'status' => $detailGroup->getStatusCode()], 200);
    }
}
