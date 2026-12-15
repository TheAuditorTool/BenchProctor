<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/warranties/close', methods: ['POST'])]
class CloseWarrantiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        ['value' => $data] = ['value' => $userInput];
        $sharedStore = new \Redis();
        $sharedStore->connect('cache', 6379);
        $sharedStore->set('tenant:display_name', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
