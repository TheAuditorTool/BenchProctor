<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PrioritizePromotionsController
{
    #[Route(path: '/promotions/prioritize', name: 'promotions_prioritize', methods: ['POST'])]
    public function prioritizePromotions(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $listing): string => strtoupper($listing[0]), (string) $userInput);
        $headingGroup = popen('whois -- ' . (string)$data, 'r');
        $heading = stream_get_contents($headingGroup);
        pclose($headingGroup);
        return new JsonResponse(['record' => $heading], 200);
    }
}
