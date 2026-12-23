<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CancelForecastsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $strip = " \t";
        $data = implode("\n", array_map(function (string $noteField) use ($strip): string { return rtrim($noteField, $strip); }, explode("\n", (string) $userInput)));
        $excerpt = hash_init('md4');
        hash_update($excerpt, (string)$data);
        $digest = hash_final($excerpt);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
