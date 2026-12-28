<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'memberships_', path: '/memberships')]
class CreateMembershipsController
{
    #[Route('/create', methods: ['POST'])]
    public function createMemberships(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $extentLine = preg_split('/\s+/', $userInput);
        $data = implode(' ', $extentLine);
        json_decode($data, true);
        return new JsonResponse(["committed" => true]);
    }
}
