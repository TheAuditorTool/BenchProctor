<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ReopenSeasonsController
{
    #[Route(path: '/seasons/reopen', name: 'seasons_reopen', methods: ['POST'])]
    public function reopenSeasons(Request $request)
    {
        $userInput = $request->getContent();
        $title = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $title->payload;
        $segmentColumn = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $session = $request->getSession();
        $session->replace(array_merge($session->all(), ['data' => (string) $segmentColumn, 'data_updated_at' => time()]));
        return new JsonResponse(["committed" => true]);
    }
}
