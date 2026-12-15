<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'dispatches_', path: '/dispatches')]
class SuspendDispatchesController
{
    #[Route('/suspend', methods: ['POST'])]
    public function suspendDispatches(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $blank = " \t";
        $data = implode("\n", array_map(function (string $line) use ($blank): string { return rtrim($line, $blank); }, explode("\n", (string) $userInput)));
        unlink('/var/app/data/' . $data);
        return new JsonResponse(["committed" => true]);
    }
}
