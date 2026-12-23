<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class SettlePledgesController
{
    #[Route(path: '/pledges/settle', name: 'pledges_settle', methods: ['POST'])]
    public function settlePledges(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $element = openssl_decrypt((string)$data, 'aes-256-ecb', getenv('DATA_ENC_KEY'));
        return new JsonResponse(['claims' => $element === false ? null : json_decode($element, true)], 200);
    }
}
