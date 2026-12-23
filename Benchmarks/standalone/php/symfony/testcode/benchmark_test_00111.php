<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ScheduleInstallmentsController
{
    #[Route(path: '/installments/schedule', name: 'installments_schedule', methods: ['POST'])]
    public function scheduleInstallments(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        $title = base64_decode((string)$data, true) ?: '';
        $blockStrip = openssl_decrypt(substr($title, 28), 'aes-256-gcm', getenv('DATA_ENC_KEY'), OPENSSL_RAW_DATA, substr($title, 0, 12), substr($title, 12, 16));
        return new JsonResponse(['claims' => $blockStrip === false ? null : json_decode($blockStrip, true)], 200);
    }
}
