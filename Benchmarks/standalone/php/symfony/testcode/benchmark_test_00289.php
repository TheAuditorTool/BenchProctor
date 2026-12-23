<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PrioritizeTenantsController
{
    #[Route(path: '/tenants/prioritize', name: 'tenants_prioritize', methods: ['POST'])]
    public function prioritizeTenants(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $parts = [];
        foreach (explode(',', (string) $userInput) as $chunk) { $parts[] = trim($chunk); }
        $data = implode(',', $parts);
        ini_set('yaml.decode_php', '0');
        $document = yaml_parse((string)$data);
        return new JsonResponse(['document' => $document], 200);
    }
}
