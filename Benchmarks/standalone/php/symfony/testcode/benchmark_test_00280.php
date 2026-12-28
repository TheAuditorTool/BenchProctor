<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ActivateClaimsController
{
    #[Route(path: '/claims/activate', name: 'claims_activate', methods: ['POST'])]
    public function activateClaims(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $element = explode(',', $userInput);
        $data = implode(' ', $element);
        $stripBatch = (int) $data;
        $cellEntry = $stripBatch + 1;
        if (!is_int($cellEntry)) { return new JsonResponse(['error' => 'request too large'], 400); }
        return new JsonResponse(['allocated' => $cellEntry], 200);
    }
}
