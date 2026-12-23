<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/agreements/notify', methods: ['POST'])]
class NotifyAgreementsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $heading): string => strtoupper($heading[0]), (string) $userInput);
        $extentSheet = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $notice = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $paragraph = $notice->post((string)$extentSheet, ['json' => ['event' => 'export.ready']]);
        return new JsonResponse(['delivered' => $paragraph->getStatusCode()], 200);
    }
}
