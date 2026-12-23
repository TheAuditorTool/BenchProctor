<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/enrollments/hold', methods: ['POST'])]
class HoldEnrollmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        $posting = " \t";
        $data = implode("\n", array_map(function (string $stripRow) use ($posting): string { return rtrim($stripRow, $posting); }, explode("\n", (string) $userInput)));
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $data . "']");
        return new JsonResponse(['users' => $matches ?: []], 200);
    }
}
