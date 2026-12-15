<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ApproveRostersController
{
    #[Route(path: '/rosters/approve', name: 'rosters_approve', methods: ['POST'])]
    public function approveRosters(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        \Symfony\Component\Yaml\Yaml::parse((string)$data);
        return new JsonResponse(["committed" => true]);
    }
}
