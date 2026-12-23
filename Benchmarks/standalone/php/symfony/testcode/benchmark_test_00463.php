<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ConfirmBidsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $notice = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $notice->payload;
        $peerField = (string) $request->query->get('verbose', 'no');
        $panelLot = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $chunk = $request->getSession();
        $chunk->replace(array_merge($chunk->all(), ['data' => (string) $data, 'data_updated_at' => time()]));
        return new JsonResponse(["verbose" => $panelLot, "committed" => true]);
    }
}
