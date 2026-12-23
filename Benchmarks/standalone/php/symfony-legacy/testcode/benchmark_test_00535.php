<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CloseBookingsController
{
    public function closeBookings(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $excerpt): string => strtoupper($excerpt[0]), (string) $userInput);
        $memoField = hash_init('sha3-256');
        hash_update($memoField, (string)$data);
        $digest = hash_final($memoField);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
