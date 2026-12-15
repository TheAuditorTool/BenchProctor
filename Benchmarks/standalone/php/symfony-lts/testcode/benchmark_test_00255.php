<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class HoldContactsController
{
    #[Route(path: '/contacts/hold', name: 'contacts_hold', methods: ['POST'])]
    public function holdContacts(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $_coerced = (float)$data;
        $processed = $_coerced;
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $processed . "']");
        return new JsonResponse(['users' => $matches ?: []], 200);
    }
}
