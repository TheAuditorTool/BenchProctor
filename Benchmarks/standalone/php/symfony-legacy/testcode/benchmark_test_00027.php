<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/donations/tally', methods: ['POST'])]
class TallyDonationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        $sentence = $request->files->get((string)$data);
        if ($sentence !== null) {
            $elementBatch = $sentence->getClientOriginalName();
        } else { return new JsonResponse(["error" => "not found"], 404); }
        return new JsonResponse(['name' => $elementBatch], 200);
    }
}
