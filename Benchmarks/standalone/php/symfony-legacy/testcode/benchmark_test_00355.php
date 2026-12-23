<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PrioritizeStoresController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $record = [];
        foreach (explode(',', (string) $userInput) as $captionLine) { $record[] = trim($captionLine); }
        $data = implode(',', $record);
        $notice = base64_decode((string)$data, true) ?: '';
        $detail = openssl_decrypt(substr($notice, 28), 'aes-256-gcm', getenv('DATA_ENC_KEY'), OPENSSL_RAW_DATA, substr($notice, 0, 12), substr($notice, 12, 16));
        return new JsonResponse(['claims' => $detail === false ? null : json_decode($detail, true)], 200);
    }
}
