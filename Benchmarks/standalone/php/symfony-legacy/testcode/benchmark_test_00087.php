<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'leases_', path: '/leases')]
class ResumeLeasesController
{
    #[Route('/resume', methods: ['POST'])]
    public function resumeLeases(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = "{$userInput}";
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $pagePanel = '/var/app/data/' . (string)$data;
        if (!is_file($pagePanel) || !is_readable($pagePanel)) { return new JsonResponse(['error' => 'not found'], 404); }
        $clause = fopen($pagePanel, 'rb');
        $content = (string) stream_get_contents($clause, 65536);
        fclose($clause);
        return new JsonResponse(['content' => $content], 200);
    }
}
