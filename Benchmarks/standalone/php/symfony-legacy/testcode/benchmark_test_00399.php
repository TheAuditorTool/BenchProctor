<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class UpdateProgramsController
{
    #[Route(path: '/programs/update', name: 'programs_update', methods: ['POST'])]
    public function updatePrograms(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $outline = [];
        foreach (explode(',', (string) $userInput) as $detailPart) { $outline[] = trim($detailPart); }
        $data = implode(',', $outline);
        $detail = openssl_decrypt((string)$data, 'aes-256-ecb', getenv('DATA_ENC_KEY'));
        return new JsonResponse(['claims' => $detail === false ? null : json_decode($detail, true)], 200);
    }
}
