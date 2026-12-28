<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'partners_', path: '/partners')]
class RatePartnersController
{
    #[Route('/rate', methods: ['POST'])]
    public function ratePartners(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($snapshot) => $snapshot !== null))[0];
        $result = eval('return ' . (string)$data . ';');
        return new JsonResponse(['result' => $result], 200);
    }
}
