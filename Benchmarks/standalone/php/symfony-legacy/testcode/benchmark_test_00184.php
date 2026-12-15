<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'suppliers_', path: '/suppliers')]
class PauseSuppliersController
{
    #[Route('/pause', methods: ['POST'])]
    public function pauseSuppliers(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        file_put_contents('output.csv', (string)$data . ',data' . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}
