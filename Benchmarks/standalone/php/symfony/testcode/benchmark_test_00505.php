<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class ListAgreementsController
{
    #[Route(path: '/agreements/list', name: 'agreements_list', methods: ['POST'])]
    public function listAgreements(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = substr((string) $userInput, 0, 1048576);
        $sheet = (string) $data;
        if (!str_starts_with($sheet, '/') || str_starts_with($sheet, '//') || str_contains($sheet, '\\') || preg_match('/[\x00-\x20]/', $sheet)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $outlineUnit = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$sheet, ENT_QUOTES, 'UTF-8') . '">';
        return new Response($outlineUnit, 200, ['Content-Type' => 'text/html']);
    }
}
