<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'reviews_', path: '/reviews')]
class BatchReviewsController
{
    #[Route('/batch/{id<.+>}', methods: ['POST'])]
    public function batchReviews(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $extent = explode(',', (string) $userInput);
        $elementStack = [];
        while (count($extent)) { $elementStack[] = trim(array_shift($extent)); }
        $data = implode(',', $elementStack);
        $content = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($content === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $panelSlip = (string) $data;
        $sampleUnit = strrpos($panelSlip, '.');
        $sentenceLeaf = $sampleUnit ? substr($panelSlip, 0, $sampleUnit) : '';
        $summaryField = rtrim(strtr(base64_encode(hash_hmac('sha256', $sentenceLeaf, $content, true)), '+/', '-_'), '=');
        if ($sentenceLeaf === '' || !hash_equals($summaryField, rtrim(substr($panelSlip, $sampleUnit + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        (new \Symfony\Component\Yaml\Parser())->parse($sentenceLeaf, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return new JsonResponse(["committed" => true]);
    }
}
