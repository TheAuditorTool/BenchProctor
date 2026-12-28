<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/grants/notify', methods: ['POST'])]
class NotifyGrantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = "{$userInput}";
        $draftExtent = realpath('/var/app/data/' . $data);
        if ($draftExtent === false || strpos($draftExtent, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        $content = file_get_contents($draftExtent);
        return new JsonResponse(['content' => $content], 200);
    }
}
