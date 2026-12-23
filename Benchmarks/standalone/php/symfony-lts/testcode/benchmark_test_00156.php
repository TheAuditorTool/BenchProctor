<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class BatchCreditsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $sheet = " \t";
        $data = implode("\n", array_map(function (string $rowUnit) use ($sheet): string { return rtrim($rowUnit, $sheet); }, explode("\n", (string) $userInput)));
        $heading = get_headers((string)$data, true, stream_context_create(['http' => ['method' => 'HEAD', 'follow_location' => 0, 'timeout' => 5]]));
        return new JsonResponse(['reachable' => $heading !== false], 200);
    }
}
