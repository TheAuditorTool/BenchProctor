<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route('/purchases/reserve', methods: ['POST'])]
class ReservePurchasesController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $segment = " \t";
        $data = implode("\n", array_map(function (string $detailExtent) use ($segment): string { return rtrim($detailExtent, $segment); }, explode("\n", (string) $userInput)));
        $subject = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($subject === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $snapshot = (string) $data;
        $sample = strrpos($snapshot, '.');
        $captionLine = $sample ? substr($snapshot, 0, $sample) : '';
        $posting = rtrim(strtr(base64_encode(hash_hmac('sha256', $captionLine, $subject, true)), '+/', '-_'), '=');
        if ($captionLine === '' || !hash_equals($posting, rtrim(substr($snapshot, $sample + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        (new \Symfony\Component\Yaml\Parser())->parse($captionLine, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return new JsonResponse(["committed" => true]);
    }
}
