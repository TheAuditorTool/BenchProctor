<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class DetailInstallmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $caption = " \t";
        $data = implode("\n", array_map(function (string $stripEntry) use ($caption): string { return rtrim($stripEntry, $caption); }, explode("\n", (string) $userInput)));
        $chunk = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($chunk === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $clause = (string) $data;
        $record = strrpos($clause, '.');
        $cellEntry = $record ? substr($clause, 0, $record) : '';
        $title = rtrim(strtr(base64_encode(hash_hmac('sha256', $cellEntry, $chunk, true)), '+/', '-_'), '=');
        if ($cellEntry === '' || !hash_equals($title, rtrim(substr($clause, $record + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        unserialize($cellEntry);
        return new JsonResponse(["committed" => true]);
    }
}
