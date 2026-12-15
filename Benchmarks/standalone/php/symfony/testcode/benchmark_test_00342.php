<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class PlanEstimatesController
{
    #[Route(path: '/estimates/plan', name: 'estimates_plan', methods: ['POST'])]
    public function planEstimates(Request $request)
    {
        $userInput = $request->getContent();
        $data = ($userInput !== null) ? $userInput : '';
        return new Response('', 302, ['Location' => (string)$data]);
    }
}
