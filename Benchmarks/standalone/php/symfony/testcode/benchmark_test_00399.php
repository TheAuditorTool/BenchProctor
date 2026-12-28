<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/pledges/extend/{id<.+>}', methods: ['POST'])]
class ExtendPledgesController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $columnItem = explode(',', $userInput);
        $data = implode(' ', $columnItem);
        json_decode($data, true);
        return new JsonResponse(["committed" => true]);
    }
}
