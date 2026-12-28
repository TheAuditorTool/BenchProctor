<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class RateStoresController
{
    #[Route(path: '/stores/rate', name: 'stores_rate', methods: ['POST'])]
    public function rateStores(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $summary = preg_split('/\s+/', $userInput);
        $data = implode(' ', $summary);
        $headingPart = (int) $data;
        $draft = intval($headingPart * 1999);
        return new JsonResponse(['line_total_cents' => $draft], 200);
    }
}
