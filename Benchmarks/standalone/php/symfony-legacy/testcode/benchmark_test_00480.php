<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/kits/merge/{id<.+>}', methods: ['POST'])]
class MergeKitsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $form = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $form->payload;
        $requested = (int) $data;
        $allocated = (int) ($requested + 1);
        return new JsonResponse(['allocated' => $allocated], 200);
    }
}
