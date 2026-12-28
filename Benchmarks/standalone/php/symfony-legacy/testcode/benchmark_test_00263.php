<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/milestones/review', methods: ['POST'])]
class ReviewMilestonesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $data = "{$userInput}";
        $peerField = (string) $request->headers->get('X-Tag', 'general');
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_tag', $peerField);
        $strip = [];
        $sentenceEntry = proc_open('getent hosts -- ' . (string)$data, [1 => ['pipe', 'w']], $strip);
        $chunk = stream_get_contents($strip[1]);
        proc_close($sentenceEntry);
        return new JsonResponse(['hosts' => $chunk], 200);
    }
}
