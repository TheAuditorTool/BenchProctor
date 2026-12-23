<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'payouts_', path: '/payouts')]
class SchedulePayoutsController
{
    #[Route('/schedule', methods: ['POST'])]
    public function schedulePayouts(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $extent = [];
        proc_open(['echo', (string)$data], [], $extent);
        return new JsonResponse(["committed" => true]);
    }
}
