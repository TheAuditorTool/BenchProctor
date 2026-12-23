<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class RankProductsController
{
    #[Route(path: '/products/rank', name: 'products_rank', methods: ['POST'])]
    public function rankProducts(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $sentence = " \t";
        $data = implode("\n", array_map(function (string $noteItem) use ($sentence): string { return rtrim($noteItem, $sentence); }, explode("\n", (string) $userInput)));
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$data);
        return new JsonResponse(["committed" => true]);
    }
}
