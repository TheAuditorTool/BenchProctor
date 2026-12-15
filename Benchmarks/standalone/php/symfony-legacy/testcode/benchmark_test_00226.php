<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class PauseDonationsController
{
    #[Route(path: '/donations/pause', name: 'donations_pause', methods: ['POST'])]
    public function pauseDonations(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $pipes = [];
        proc_open(['echo', (string)$data], [], $pipes);
        return new JsonResponse(["committed" => true]);
    }
}
