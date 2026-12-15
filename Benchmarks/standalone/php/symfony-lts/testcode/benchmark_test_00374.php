<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PlanAppointmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = sprintf('%s', $userInput);
        $digest = sha1((string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
