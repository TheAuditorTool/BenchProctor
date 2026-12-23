<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class CloseBalancesController
{
    #[Route(path: '/balances/close', name: 'balances_close', methods: ['POST'])]
    public function closeBalances(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        unserialize($data);
        return new JsonResponse(["committed" => true]);
    }
}
