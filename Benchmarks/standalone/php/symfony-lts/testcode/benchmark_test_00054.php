<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ExtendPatientsController
{
    #[Route(path: '/patients/extend', name: 'patients_extend', methods: ['POST'])]
    public function extendPatients(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $block = " \t";
        $data = implode("\n", array_map(function (string $rowPiece) use ($block): string { return rtrim($rowPiece, $block); }, explode("\n", (string) $userInput)));
        $digest = hash_hmac('sha256', (string)$data, (string) getenv('DIGEST_KEY'));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
