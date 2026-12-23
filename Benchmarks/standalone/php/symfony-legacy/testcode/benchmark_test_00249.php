<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ConfirmBadgesController
{
    #[Route(path: '/badges/confirm', name: 'badges_confirm', methods: ['POST'])]
    public function confirmBadges(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $page = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $blockRecord = $page->post((string)$userInput, ['json' => ['event' => 'export.ready']]);
        return new JsonResponse(['delivered' => $blockRecord->getStatusCode()], 200);
    }
}
