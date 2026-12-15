<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/positions/restore', methods: ['POST'])]
class RestorePositionsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        $data = sprintf('%s', $userInput);
        $_coerced = (float)$data;
        $processed = $_coerced;
        error_log('action=' . (string)$processed . PHP_EOL, 3, '/var/log/app/actions.log');
        return new JsonResponse(["committed" => true]);
    }
}
