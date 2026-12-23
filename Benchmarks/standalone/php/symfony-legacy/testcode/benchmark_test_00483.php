<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class PlanPackagesController
{
    #[Route(path: '/packages/plan', name: 'packages_plan', methods: ['POST'])]
    public function planPackages(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = ($userInput !== null) ? $userInput : '';
        $digest = hash('sha3-256', (string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
