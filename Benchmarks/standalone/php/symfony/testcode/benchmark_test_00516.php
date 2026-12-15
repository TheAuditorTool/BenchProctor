<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'surveys_', path: '/surveys')]
class ArchiveSurveysController
{
    #[Route('/archive', methods: ['POST'])]
    public function archiveSurveys(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $_coerced = (int)$data;
        $parsedId = $_coerced;
        $stmt = $conn->prepare('SELECT * FROM users WHERE id = \'' . $parsedId . '\'');
        $rows = $stmt->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $rows], 200);
    }
}
