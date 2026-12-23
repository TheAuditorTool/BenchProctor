<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class PinClaimsController
{
    #[Route(path: '/claims/pin', name: 'claims_pin', methods: ['POST'])]
    public function pinClaims(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sentence = " \t";
        $data = implode("\n", array_map(function (string $pageStack) use ($sentence): string { return rtrim($pageStack, $sentence); }, explode("\n", (string) $userInput)));
        \Symfony\Component\Yaml\Yaml::parse((string)$data);
        return new JsonResponse(["committed" => true]);
    }
}
