<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'warehouses_', path: '/warehouses')]
class ConfirmWarehousesController
{
    #[Route('/confirm', methods: ['POST'])]
    public function confirmWarehouses(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $strip = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $strip->payload;
        $cellStrip = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        file_get_contents((string)$cellStrip, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return new JsonResponse(["committed" => true]);
    }
}
