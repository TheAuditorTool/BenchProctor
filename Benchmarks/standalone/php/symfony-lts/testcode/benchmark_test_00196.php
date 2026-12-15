<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'drivers_', path: '/drivers')]
class RankDriversController
{
    #[Route('/rank', methods: ['POST'])]
    public function rankDrivers(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $form = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $form->payload;
        $_coerced = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $parsedBool = $_coerced;
        $flashes = $request->getSession()->getFlashBag();
        $flashes->add('verified_notice', (string) $parsedBool);
        return new JsonResponse(["committed" => true]);
    }
}
