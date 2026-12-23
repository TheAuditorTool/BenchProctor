<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'packages_', path: '/packages')]
class PausePackagesController
{
    #[Route('/pause', methods: ['POST'])]
    public function pausePackages(Request $request, Connection $conn)
    {
        $userInput = (string) $request->getUser();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $heading = preg_split('/\s+/', $userInput);
        $data = implode(' ', $heading);
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+#', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $noteLine = $conn->prepare('SELECT * FROM users WHERE id = \'' . $data . '\'');
        $item = $noteLine->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $item], 200);
    }
}
