<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class AssignFacilitiesController
{
    #[Route(path: '/facilities/assign', name: 'facilities_assign', methods: ['POST'])]
    public function assignFacilities(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $moved = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$data);
        return new JsonResponse(['moved' => $moved], 200);
    }
}
