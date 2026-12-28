<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'vehicles_', path: '/vehicles')]
class RescheduleVehiclesController
{
    #[Route('/reschedule', methods: ['POST'])]
    public function rescheduleVehicles(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $stripStack = escapeshellarg((string)$data);
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$stripStack);
        return new JsonResponse(["committed" => true]);
    }
}
