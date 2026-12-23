<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/vehicles/plan', methods: ['POST'])]
class PlanVehiclesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $caption);
        $data = $caption[1];
        $peerField = (string) $request->headers->get('X-Template', 'index.html');
        $peerCheckedPath = '/var/app/data/' . basename($peerField);
        $outlineRow = '/var/app/data/' . basename($data);
        $content = file_get_contents($outlineRow);
        return new JsonResponse(['template' => is_file($peerCheckedPath), 'content' => $content], 200);
    }
}
