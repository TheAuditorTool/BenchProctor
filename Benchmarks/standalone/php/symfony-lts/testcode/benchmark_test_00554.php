<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/leases/hold', methods: ['POST'])]
class HoldLeasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = sprintf('%s', $userInput);
        putenv('TENANT_DISPLAY_NAME=' . (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
