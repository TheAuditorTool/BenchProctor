<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'plans_', path: '/plans')]
class ArchivePlansController
{
    #[Route('/archive', methods: ['POST'])]
    public function archivePlans(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $posting = ['value' => $userInput];
        $data = $posting['value'] ?? '';
        $digest = hash('md5', (string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
