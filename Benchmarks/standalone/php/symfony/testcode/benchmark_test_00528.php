<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class TallyDiscountsController
{
    #[Route(path: '/discounts/tally', name: 'discounts_tally', methods: ['POST'])]
    public function tallyDiscounts(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $titlePart = [];
        $titlePart[] = (string) $userInput;
        $data = implode('', $titlePart);
        $partGroup = (float)$data;
        $request->getSession()->set('data', (string) $partGroup);
        return new JsonResponse(["committed" => true]);
    }
}
