<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'stores_', path: '/stores')]
class TallyStoresController
{
    #[Route('/tally', methods: ['POST'])]
    public function tallyStores(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($segment) => $segment !== null))[0];
        $elementLine = (int) $data;
        $paragraph = (int) ($elementLine + 1);
        return new JsonResponse(['allocated' => $paragraph], 200);
    }
}
