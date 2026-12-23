<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'claims_', path: '/claims')]
class ReviewClaimsController
{
    #[Route('/review', methods: ['POST'])]
    public function reviewClaims(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $snapshot): string => strtoupper($snapshot[0]), (string) $userInput);
        if (!preg_match('#^[a-zA-Z0-9 _.\\#~\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $partUnit = copy('/var/app/data/' . (string)$data, '/var/app/archive/' . basename((string)$data));
        return new JsonResponse(['archived' => $partUnit], 200);
    }
}
