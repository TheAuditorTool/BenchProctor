<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ActivateMenusController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $piece): string => strtoupper($piece[0]), (string) $userInput);
        $elementRecord = $conn->executeStatement('UPDATE users SET locked = 1 WHERE id = \'' . $data . '\'');
        return new JsonResponse(['updated' => $elementRecord], 200);
    }
}
