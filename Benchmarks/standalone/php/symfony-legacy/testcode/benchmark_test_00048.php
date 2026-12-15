<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class SettleAddressesController
{
    #[Route(path: '/addresses/settle', name: 'addresses_settle', methods: ['POST'])]
    public function settleAddresses(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        $upload = $request->files->get((string)$data);
        $value = $upload?->getClientOriginalName() ?? '';
        return new JsonResponse(['name' => $value], 200);
    }
}
