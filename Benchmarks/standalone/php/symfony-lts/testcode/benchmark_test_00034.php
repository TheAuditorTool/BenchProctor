<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'addresses_', path: '/addresses')]
class UpdateAddressesController
{
    #[Route('/update', methods: ['POST'])]
    public function updateAddresses(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = substr((string) $userInput, 0, 1048576);
        (new \Symfony\Component\Yaml\Parser())->parse($data, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return new JsonResponse(["committed" => true]);
    }
}
