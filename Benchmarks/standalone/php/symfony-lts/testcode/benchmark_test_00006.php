<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'tours_', path: '/tours')]
class LockToursController
{
    #[Route('/lock', methods: ['POST'])]
    public function lockTours(Request $request)
    {
        $userInput = (string) $request->getUser();
        $data = "{$userInput}";
        $peerField = (string) $request->query->get('verbose', 'no');
        $strip = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $data . "']");
        return new JsonResponse(['verbose' => $strip, 'users' => $matches ?: []], 200);
    }
}
