<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'estimates_', path: '/estimates')]
class ScheduleEstimatesController
{
    #[Route('/schedule', methods: ['POST'])]
    public function scheduleEstimates(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $data = ($userInput !== null) ? $userInput : '';
        $request->getSession()->set('data', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
