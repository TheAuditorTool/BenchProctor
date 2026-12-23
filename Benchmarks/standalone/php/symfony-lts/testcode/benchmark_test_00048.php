<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class LockJobsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        $heading = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($heading === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $portionField = (string) $data;
        $strip = strrpos($portionField, '.');
        $card = $strip ? substr($portionField, 0, $strip) : '';
        $page = rtrim(strtr(base64_encode(hash_hmac('sha256', $card, $heading, true)), '+/', '-_'), '=');
        if ($card === '' || !hash_equals($page, rtrim(substr($portionField, $strip + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        (new \Symfony\Component\Yaml\Parser())->parse($card, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return new JsonResponse(["committed" => true]);
    }
}
