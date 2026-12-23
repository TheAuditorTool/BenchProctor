<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'assets_', path: '/assets')]
class DetailAssetsController
{
    #[Route('/detail', methods: ['POST'])]
    public function detailAssets(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $summary = ['value' => $userInput];
        $data = $summary['value'] ?? '';
        $slotLine = realpath('/var/app/data/' . $data);
        if ($slotLine === false || strpos($slotLine, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        $heading = (string)$slotLine;
        if (!is_file($heading) || !is_readable($heading)) { return new JsonResponse(['error' => 'not found'], 404); }
        $slot = fopen($heading, 'rb');
        $content = (string) stream_get_contents($slot, 65536);
        fclose($slot);
        return new JsonResponse(['content' => $content], 200);
    }
}
