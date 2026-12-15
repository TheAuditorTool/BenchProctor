<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ArchiveKitsController
{
    #[Route(path: '/kits/archive', name: 'kits_archive', methods: ['POST'])]
    public function archiveKits(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $claims = openssl_decrypt((string)$data, 'aes-256-ecb', getenv('DATA_ENC_KEY'));
        return new JsonResponse(['claims' => $claims === false ? null : json_decode($claims, true)], 200);
    }
}
