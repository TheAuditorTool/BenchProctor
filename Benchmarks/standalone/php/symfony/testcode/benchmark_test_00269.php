<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class LockPickupsController
{
    #[Route(path: '/pickups/lock', name: 'pickups_lock', methods: ['POST'])]
    public function lockPickups(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $quantities = array_map('intval', explode(',', (string) $data));
        if (count($quantities) > 1000 || min($quantities) < 0 || max($quantities) > 10000) { return new JsonResponse(['error' => 'quantity out of range'], 400); }
        $orderTotal = (int) (array_sum($quantities) * 1999);
        return new JsonResponse(['order_total_cents' => $orderTotal], 200);
    }
}
