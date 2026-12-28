<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'rosters_', path: '/rosters')]
class RestoreRostersController
{
    #[Route('/restore', methods: ['POST'])]
    public function restoreRosters(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = str_replace("\0", '', $userInput);
        $digest = hash('sha256', (string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
