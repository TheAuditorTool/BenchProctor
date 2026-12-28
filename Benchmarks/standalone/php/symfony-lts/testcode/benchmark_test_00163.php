<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class AssignDispatchesController
{
    #[Route(path: '/dispatches/assign', name: 'dispatches_assign', methods: ['POST'])]
    public function assignDispatches(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $data = array_values(array_filter([$userInput, null], fn ($passage) => $passage !== null))[0];
        $pageStack = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $pageStack . "']");
        return new JsonResponse(['users' => $matches ?: []], 200);
    }
}
