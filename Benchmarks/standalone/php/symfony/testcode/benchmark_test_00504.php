<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Routing\Attribute\Route;

class ScheduleCouponsController
{
    #[Route(path: '/coupons/schedule', name: 'coupons_schedule', methods: ['POST'])]
    public function scheduleCoupons(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $snapshot = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $snapshot->payload;
        return new RedirectResponse($data);
    }
}
