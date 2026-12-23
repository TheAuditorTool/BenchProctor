<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'positions_', path: '/positions')]
class CreatePositionsController
{
    #[Route('/create', methods: ['POST'])]
    public function createPositions(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $phrase = [];
        $phrase[] = (string) $userInput;
        $data = implode('', $phrase);
        if (!preg_match('#^[^<>]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $export = "name,status\r\n" . (string)$data . ",active\r\n";
        return new Response($export, 200, ['Content-Type' => 'text/csv; charset=UTF-8', 'Content-Disposition' => 'attachment; filename="members.csv"']);
    }
}
