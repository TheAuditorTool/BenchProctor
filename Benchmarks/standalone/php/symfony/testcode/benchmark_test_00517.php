<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'quotes_', path: '/quotes')]
class RestoreQuotesController
{
    #[Route('/restore', methods: ['POST'])]
    public function restoreQuotes(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        ['value' => $data] = ['value' => $userInput];
        $upload = $request->files->get((string)$data);
        $value = $upload?->getClientOriginalName() ?? '';
        return new JsonResponse(['name' => $value], 200);
    }
}
