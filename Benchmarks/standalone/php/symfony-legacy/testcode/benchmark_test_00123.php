<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'deposits_', path: '/deposits')]
class ScheduleDepositsController
{
    #[Route('/schedule/{id<.+>}', methods: ['POST'])]
    public function scheduleDeposits(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $card = explode(',', (string) $userInput);
        $recordSlip = [];
        while (count($card)) { $recordSlip[] = trim(array_shift($card)); }
        $data = implode(',', $recordSlip);
        $slot = realpath('/var/app/data/' . $data);
        if ($slot === false || strpos($slot, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse((string)$slot);
    }
}
