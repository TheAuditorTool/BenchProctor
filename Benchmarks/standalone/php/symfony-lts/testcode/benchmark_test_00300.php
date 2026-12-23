<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class HoldFulfillmentsController
{
    #[Route(path: '/fulfillments/hold', name: 'fulfillments_hold', methods: ['POST'])]
    public function holdFulfillments(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $chunk = " \t";
        $data = implode("\n", array_map(function (string $fieldPiece) use ($chunk): string { return rtrim($fieldPiece, $chunk); }, explode("\n", (string) $userInput)));
        $text = [];
        proc_open(['echo', (string)$data], [], $text);
        return new JsonResponse(["committed" => true]);
    }
}
