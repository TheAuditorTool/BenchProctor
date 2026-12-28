<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class FinalizePromotionsController
{
    #[Route(path: '/promotions/finalize', name: 'promotions_finalize', methods: ['POST'])]
    public function finalizePromotions(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $excerpt = realpath('/var/app/data/' . $userInput);
        if ($excerpt === false || strpos($excerpt, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        $titleExtent = (string)$excerpt;
        if (!is_file($titleExtent) || !is_readable($titleExtent)) { return new JsonResponse(['error' => 'not found'], 404); }
        $field = fopen($titleExtent, 'rb');
        $content = (string) stream_get_contents($field, 65536);
        fclose($field);
        return new JsonResponse(['content' => $content], 200);
    }
}
