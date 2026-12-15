<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'partners_', path: '/partners')]
class PausePartnersController
{
    #[Route('/pause', methods: ['POST'])]
    public function pausePartners(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $data = (!empty($userInput)) ? $userInput : '';
        (new \Symfony\Component\Yaml\Parser())->parse($data, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return new JsonResponse(["committed" => true]);
    }
}
