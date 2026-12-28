<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'tenants_', path: '/tenants')]
class UpdateTenantsController
{
    #[Route('/update', methods: ['POST'])]
    public function updateTenants(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $title = openssl_decrypt((string)$data, 'aes-256-ecb', getenv('DATA_ENC_KEY'));
        return new JsonResponse(['claims' => $title === false ? null : json_decode($title, true)], 200);
    }
}
