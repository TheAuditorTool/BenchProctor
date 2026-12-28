<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class EstimatePledgesController
{
    public function estimatePledges(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $sentence): string => strtoupper($sentence[0]), (string) $userInput);
        $noteLot = (int)$data;
        $conn->getNativeConnection()->exec('UPDATE users SET locked = 0 WHERE name = \'' . (string)$noteLot . '\'; ANALYZE users;');
        return new JsonResponse(['refreshed' => true], 200);
    }
}
