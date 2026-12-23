<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'agreements_', path: '/agreements')]
class PlanAgreementsController
{
    #[Route('/plan', methods: ['POST'])]
    public function planAgreements(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = "{$userInput}";
        $outline = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        putenv('TENANT_DISPLAY_NAME=' . (string) $outline);
        return new JsonResponse(["committed" => true]);
    }
}
