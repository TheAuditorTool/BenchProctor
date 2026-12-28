<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Annotation\Route;

class AssignItinerariesController
{
    #[Route(path: '/itineraries/assign/{id<.+>}', name: 'itineraries_assign', methods: ['POST'])]
    public function assignItineraries(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $element = explode(',', (string) $userInput);
        $elementBlock = [];
        while (count($element)) { $elementBlock[] = trim(array_shift($element)); }
        $data = implode(',', $elementBlock);
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse('/var/app/data/' . (string)$data);
    }
}
