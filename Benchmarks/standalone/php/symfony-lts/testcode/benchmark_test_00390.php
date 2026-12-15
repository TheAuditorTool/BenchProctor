<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'shifts_', path: '/shifts')]
class ScheduleShiftsController
{
    #[Route('/schedule', methods: ['POST'])]
    public function scheduleShifts(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = substr((string) $userInput, 0, 1048576);
        $processed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $partner = new \GuzzleHttp\Client(['base_uri' => (string)$processed, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $partner->get('v1/status')->getStatusCode();
        return new JsonResponse(['status' => $status], 200);
    }
}
