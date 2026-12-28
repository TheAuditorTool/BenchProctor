<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'customers_', path: '/customers')]
class SubmitCustomersController
{
    #[Route('/submit', methods: ['POST'])]
    public function submitCustomers(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $contentTile = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $contentTile['value'];
        \Symfony\Component\Yaml\Yaml::parse((string)$data);
        return new JsonResponse(["committed" => true]);
    }
}
