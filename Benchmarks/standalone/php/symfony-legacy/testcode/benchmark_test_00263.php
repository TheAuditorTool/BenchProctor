<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'products_', path: '/products')]
class ReviewProductsController
{
    #[Route('/review/{id<.+>}', methods: ['POST'])]
    public function reviewProducts(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        system('ping -c 1 -- ' . (string)$data);
        return new JsonResponse(["committed" => true]);
    }
}
