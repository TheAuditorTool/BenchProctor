<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ResumeEstimatesController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ResumeEstimates']) ?: '';
        $element = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $element['value'];
        $headingGroup = random_bytes(16);
        $subject = new \phpseclib4\Crypt\RC4();
        $subject->setKey(hash_hmac('sha256', $headingGroup, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $headingGroup . $subject->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ResumeEstimates', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
