<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'partners_', path: '/partners')]
class FinalizePartnersController
{
    #[Route('/finalize', methods: ['POST'])]
    public function finalizePartners(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $block = $request->files->get((string)$userInput);
        $tileRecord = $block->getClientOriginalName();
        return new JsonResponse(['name' => $tileRecord], 200);
    }
}
