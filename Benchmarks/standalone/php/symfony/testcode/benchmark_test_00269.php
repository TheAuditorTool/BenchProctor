<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class AssignProposalsController
{
    #[Route(path: '/proposals/assign', name: 'proposals_assign', methods: ['POST'])]
    public function assignProposals(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $strip = [];
        $strip[] = (string) $userInput;
        $data = implode('', $strip);
        $phraseGroup = str_replace('../', '', (string) $data);
        $phrase = copy('/var/app/data/' . (string)$phraseGroup, '/var/app/archive/' . basename((string)$phraseGroup));
        return new JsonResponse(['archived' => $phrase], 200);
    }
}
