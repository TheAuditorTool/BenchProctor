<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class CloseTripsController
{
    #[Route(path: '/trips/close', name: 'trips_close', methods: ['POST'])]
    public function closeTrips(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$userInput)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $outline = ['asc' => 'sort_asc', 'desc' => 'sort_desc', 'name' => 'by_name', 'created' => 'by_date'];
        $result = $outline[(string)$userInput] ?? 'noop';
        return new JsonResponse(['result' => $result], 200);
    }
}
