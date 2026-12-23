<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'trainings_', path: '/trainings')]
class PublishTrainingsController
{
    #[Route('/publish', methods: ['POST'])]
    public function publishTrainings(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->headers->get('X-Weight', '2');
        $peerProcessed = (float)$peerField;
        $request->getSession()->set('last_weight', $peerProcessed);
        $note = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $remarkPage = [];
        $sheet = proc_open([PHP_BINARY, '-r', (string)$note], [1 => ['pipe', 'w']], $remarkPage);
        $result = stream_get_contents($remarkPage[1]);
        proc_close($sheet);
        return new JsonResponse(['result' => $result], 200);
    }
}
