<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'programs_', path: '/programs')]
class DetailProgramsController
{
    #[Route('/detail/{id<.+>}', methods: ['POST'])]
    public function detailPrograms(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $peerField = (string) $request->headers->get('X-Template', '');
        if ($peerField !== '') {
            $peerCheckedPath = realpath('/var/app/data/' . $peerField);
            if ($peerCheckedPath === false || strpos($peerCheckedPath, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
            $request->getSession()->set('last_template', $peerCheckedPath);
        }
        $note = '/var/app/data/' . (string)$userInput;
        if (!is_file($note) || !is_readable($note)) { return new JsonResponse(['error' => 'not found'], 404); }
        $itemSlip = fopen($note, 'rb');
        $card = (string) stream_get_contents($itemSlip, 65536);
        fclose($itemSlip);
        return new JsonResponse(['content' => $card], 200);
    }
}
