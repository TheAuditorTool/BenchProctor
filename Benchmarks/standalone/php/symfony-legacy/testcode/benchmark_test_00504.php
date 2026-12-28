<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/enrollments/prioritize', methods: ['POST'])]
class PrioritizeEnrollmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = json_decode($userInput, true)['value'] ?? '';
        $peerField = (string) $request->query->get('region', 'north');
        $chunk = [];
        proc_close(proc_open(['logger', '-t', 'region', '--', $peerField], [], $chunk));
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $extentCard = popen('whois -- ' . (string)$data, 'r');
        $cardEntry = stream_get_contents($extentCard);
        pclose($extentCard);
        return new JsonResponse(['record' => $cardEntry], 200);
    }
}
