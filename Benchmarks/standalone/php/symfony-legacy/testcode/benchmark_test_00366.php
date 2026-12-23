<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class DuplicateProposalsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $subject = " \t";
        $data = implode("\n", array_map(function (string $quoteGroup) use ($subject): string { return rtrim($quoteGroup, $subject); }, explode("\n", (string) $userInput)));
        (new \Symfony\Component\Yaml\Parser())->parse($data, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return new JsonResponse(["committed" => true]);
    }
}
