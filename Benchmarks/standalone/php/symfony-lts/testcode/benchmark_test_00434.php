<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ReopenPlansController
{
    #[Route(path: '/plans/reopen', name: 'plans_reopen', methods: ['POST'])]
    public function reopenPlans(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $entryUnit): string => strtoupper($entryUnit[0]), (string) $userInput);
        $pageRow = hash_hmac('sha256', 'enc', (string) getenv('DATA_ENC_KEY'), true);
        $headingSlip = hash_hmac('sha256', 'mac', (string) getenv('DATA_ENC_KEY'), true);
        $remarkExtent = random_bytes(16);
        $slotEntry = $remarkExtent . openssl_encrypt((string)$data, 'aes-256-cbc', $pageRow, OPENSSL_RAW_DATA, $remarkExtent);
        $ciphertext = $slotEntry . hash_hmac('sha256', $slotEntry, $headingSlip, true);
        return new JsonResponse(['ciphertext' => $ciphertext], 200);
    }
}
