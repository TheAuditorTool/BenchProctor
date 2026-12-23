<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/fulfillments/pin', methods: ['POST'])]
class PinFulfillmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $outline = [];
        foreach (explode(',', (string) $userInput) as $sampleStrip) { $outline[] = trim($sampleStrip); }
        $data = implode(',', $outline);
        $peerField = (string) $request->query->get('theme', '');
        if ($peerField !== '') {
            $peerCheckedPath = realpath('/var/app/data/' . $peerField);
            if ($peerCheckedPath === false || strpos($peerCheckedPath, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
            $request->getSession()->set('last_theme', $peerCheckedPath);
        }
        $strip = '/var/app/data/' . (string)$data;
        if (!is_file($strip) || !is_readable($strip)) { return new JsonResponse(['error' => 'not found'], 404); }
        $page = fopen($strip, 'rb');
        $content = (string) stream_get_contents($page, 65536);
        fclose($page);
        return new JsonResponse(['content' => $content], 200);
    }
}
