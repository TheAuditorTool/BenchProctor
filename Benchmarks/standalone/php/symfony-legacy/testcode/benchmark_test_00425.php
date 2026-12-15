<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class SuspendPackagesController
{
    #[Route(path: '/packages/suspend', name: 'packages_suspend', methods: ['POST'])]
    public function suspendPackages(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $data = sprintf('%s', $userInput);
        unserialize($data);
        return new JsonResponse(["committed" => true]);
    }
}
