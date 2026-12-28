<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class TransferTasksController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $text = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $text->payload;
        $sharedStore = new \Redis();
        $sharedStore->connect('cache', 6379);
        $sharedStore->set('tenant:display_name', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
