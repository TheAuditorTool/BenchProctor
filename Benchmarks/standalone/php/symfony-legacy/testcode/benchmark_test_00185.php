<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class LockSurveysController
{
    #[Route(path: '/surveys/lock', name: 'surveys_lock', methods: ['POST'])]
    public function lockSurveys(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $excerptBatch = ['value' => $userInput];
        $data = $excerptBatch['value'] ?? '';
        $peerField = (string) $request->headers->get('X-Reason', 'none');
        $remarkPage = preg_replace('#[\\r\\n]|[A-Za-z0-9]{4,}#', '****', (string)$peerField);
        if (!preg_match('#^[a-zA-Z0-9 _.%\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        error_log('action=' . (string)$data . PHP_EOL, 3, '/var/log/app/actions.log');
        return new JsonResponse(["reason" => $remarkPage, "committed" => true]);
    }
}
