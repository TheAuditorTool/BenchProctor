<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/proposals/resume', methods: ['POST'])]
class ResumeProposalsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $note = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $note->value();
        $headingPiece = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $cell = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $snapshotRecord = random_bytes(16);
        $pieceLine = $snapshotRecord . openssl_encrypt((string)$data, 'aes-256-cbc', $headingPiece, OPENSSL_RAW_DATA, $snapshotRecord);
        $ciphertext = $pieceLine . hash_hmac('sha256', $pieceLine, $cell, true);
        return new JsonResponse(['ciphertext' => $ciphertext], 200);
    }
}
