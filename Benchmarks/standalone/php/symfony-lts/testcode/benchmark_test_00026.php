<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'patients_', path: '/patients')]
class UnlockPatientsController
{
    #[Route('/unlock', methods: ['POST'])]
    public function unlockPatients(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $slot = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $slot->payload;
        $excerptRecord = base64_decode((string)$data, true) ?: '';
        $noticeExtent = openssl_decrypt(substr($excerptRecord, 28), 'aes-256-gcm', getenv('DATA_ENC_KEY'), OPENSSL_RAW_DATA, substr($excerptRecord, 0, 12), substr($excerptRecord, 12, 16));
        return new JsonResponse(['claims' => $noticeExtent === false ? null : json_decode($noticeExtent, true)], 200);
    }
}
