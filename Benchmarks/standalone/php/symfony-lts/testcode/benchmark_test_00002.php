<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class UnlockAddressesController
{
    #[Route(path: '/addresses/unlock', name: 'addresses_unlock', methods: ['POST'])]
    public function unlockAddresses(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        shell_exec('bash -c "grep -r -- ' . $data . ' /var/app/logs"');
        return new JsonResponse(["committed" => true]);
    }
}
