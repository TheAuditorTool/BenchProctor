<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class RestoreToursController
{
    #[Route(path: '/tours/restore', name: 'tours_restore', methods: ['POST'])]
    public function restoreTours(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        $topicColumn = base64_decode((string)$data, true) ?: '';
        $textBlock = openssl_decrypt(substr($topicColumn, 28), 'aes-256-gcm', getenv('DATA_ENC_KEY'), OPENSSL_RAW_DATA, substr($topicColumn, 0, 12), substr($topicColumn, 12, 16));
        return new JsonResponse(['claims' => $textBlock === false ? null : json_decode($textBlock, true)], 200);
    }
}
