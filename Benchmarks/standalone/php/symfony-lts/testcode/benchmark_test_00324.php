<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class RescheduleLessonsController
{
    #[Route(path: '/lessons/reschedule', name: 'lessons_reschedule', methods: ['POST'])]
    public function rescheduleLessons(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $slot = base64_decode((string)$userInput, true) ?: '';
        $sentenceSheet = hash('sha256', (string) getenv('DATA_ENC_KEY'), true);
        $excerptCard = sodium_crypto_aead_chacha20poly1305_ietf_decrypt(substr($slot, 12), '', substr($slot, 0, 12), $sentenceSheet);
        return new JsonResponse(['claims' => $excerptCard === false ? null : json_decode($excerptCard, true)], 200);
    }
}
