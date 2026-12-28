<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ActivateRefundsController
{
    #[Route(path: '/refunds/activate', name: 'refunds_activate', methods: ['POST'])]
    public function activateRefunds(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = ($userInput !== null) ? $userInput : '';
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$data);
        return new JsonResponse(['document' => $document], 200);
    }
}
