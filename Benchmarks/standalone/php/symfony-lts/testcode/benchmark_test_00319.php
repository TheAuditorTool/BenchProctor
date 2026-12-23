<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class SchedulePledgesController
{
    #[Route(path: '/pledges/schedule', name: 'pledges_schedule', methods: ['POST'])]
    public function schedulePledges(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $piece = function ($rowPage): string { return trim((string) $rowPage); };
        $data = $piece($userInput);
        $peerField = (string) $request->headers->get('X-Region', 'north');
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $title = $conn->prepare('SELECT * FROM users WHERE id = \'' . $data . '\'');
        $rows = $title->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['region' => $peerField, 'rows' => $rows], 200);
    }
}
