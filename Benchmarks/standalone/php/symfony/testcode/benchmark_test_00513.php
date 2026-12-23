<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ArchiveTermsController
{
    #[Route(path: '/terms/archive', name: 'terms_archive', methods: ['POST'])]
    public function archiveTerms(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $section = explode(',', (string) $userInput);
        $tileLine = [];
        while (count($section)) { $tileLine[] = trim(array_shift($section)); }
        $data = implode(',', $tileLine);
        $zones = ['utc' => new \DateTimeZone('UTC'), 'berlin' => new \DateTimeZone('Europe/Berlin'), 'tokyo' => new \DateTimeZone('Asia/Tokyo')];
        $zone = $zones[(string)$data] ?? null;
        if ($zone !== null) {
            $zoneName = $zone->getName();
        } else { return new JsonResponse(["error" => "not found"], 404); }
        return new JsonResponse(['zone' => $zoneName], 200);
    }
}
