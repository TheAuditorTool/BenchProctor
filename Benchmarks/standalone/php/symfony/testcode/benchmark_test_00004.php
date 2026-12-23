<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'portfolios_', path: '/portfolios')]
class CancelPortfoliosController
{
    #[Route('/cancel', methods: ['POST'])]
    public function cancelPortfolios(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = sprintf('%s', $userInput);
        $block = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($block === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $recordRow = (string) $data;
        $clause = strrpos($recordRow, '.');
        $record = $clause ? substr($recordRow, 0, $clause) : '';
        $draft = rtrim(strtr(base64_encode(hash_hmac('sha256', $record, $block, true)), '+/', '-_'), '=');
        if ($record === '' || !hash_equals($draft, rtrim(substr($recordRow, $clause + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        (new \Symfony\Component\Yaml\Parser())->parse($record, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return new JsonResponse(["committed" => true]);
    }
}
