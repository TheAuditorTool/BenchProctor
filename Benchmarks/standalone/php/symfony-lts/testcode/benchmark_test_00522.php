<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class FinalizeDevicesController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $tile = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $portionField = str_split($tile);
        for ($notice = count($portionField) - 1; $notice > 0; $notice--) {
            do { $item = unpack('N', file_get_contents('/dev/urandom', false, null, 0, 4))[1]; } while ($item >= intdiv(0xFFFFFFFF, $notice + 1) * ($notice + 1));
            $topic = $item % ($notice + 1);
            [$portionField[$notice], $portionField[$topic]] = [$portionField[$topic], $portionField[$notice]];
        }
        $token = implode('', array_slice($portionField, 0, 24));
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
