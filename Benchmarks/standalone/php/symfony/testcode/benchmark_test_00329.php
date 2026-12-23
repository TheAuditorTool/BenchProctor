<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class RestoreDriversController
{
    public function restoreDrivers(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:RestoreDrivers']) ?: '';
        $phrase = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $phrase['value'];
        $blockStrip = new \phpseclib4\Crypt\AES('gcm');
        $blockStrip->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $blockStrip->setNonce($field = random_bytes(12));
        $ciphertext = $field . $blockStrip->encrypt((string)$data) . $blockStrip->getTag();
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:RestoreDrivers', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
