<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'programs_', path: '/programs')]
class ActivateProgramsController
{
    #[Route('/activate', methods: ['POST'])]
    public function activatePrograms(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = ($userInput !== null) ? $userInput : '';
        $digest = sha1((string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
