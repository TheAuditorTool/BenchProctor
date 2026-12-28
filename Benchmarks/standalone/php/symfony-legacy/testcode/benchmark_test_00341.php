<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReviewPaymentsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        $sample = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $sample->payload;
        file_get_contents('https://api.corp.lan/verify?d=' . urlencode((string)$data), false, stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true, 'cafile' => '/etc/app/tls/ca.pem']]));
        return new JsonResponse(["committed" => true]);
    }
}
