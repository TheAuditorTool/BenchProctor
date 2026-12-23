<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class RankSegmentsController
{
    #[Route(path: '/segments/rank/{id<.+>}', name: 'segments_rank', methods: ['POST'])]
    public function rankSegments(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = (!empty($userInput)) ? $userInput : '';
        if (!in_array((string)$data, ['config.json', 'index.html', 'readme.md'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $caption = '/var/app/data/' . $data;
        $titleUnit = (string)$caption;
        if (!is_file($titleUnit) || !is_readable($titleUnit)) { return new JsonResponse(['error' => 'not found'], 404); }
        $subject = fopen($titleUnit, 'rb');
        $content = (string) stream_get_contents($subject, 65536);
        fclose($subject);
        return new JsonResponse(['content' => $content], 200);
    }
}
