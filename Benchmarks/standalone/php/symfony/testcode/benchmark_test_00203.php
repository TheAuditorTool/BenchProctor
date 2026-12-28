<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class CloseBidsController
{
    #[Route(path: '/bids/close', name: 'bids_close', methods: ['POST'])]
    public function closeBids(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        preg_match('/\A(.*)\z/s', (string) $userInput, $posting);
        $data = $posting[1];
        $textPiece = ['utc' => new \DateTimeZone('UTC'), 'berlin' => new \DateTimeZone('Europe/Berlin'), 'tokyo' => new \DateTimeZone('Asia/Tokyo')];
        $content = $textPiece[(string)$data] ?? null;
        if ($content !== null) {
            $row = $content->getName();
        } else { return new JsonResponse(["error" => "not found"], 404); }
        return new JsonResponse(['zone' => $row], 200);
    }
}
