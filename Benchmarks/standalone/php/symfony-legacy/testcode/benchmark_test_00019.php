<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class SummarizeParcelsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $segment = (array) $request->getSession()->get('owned_records', []);
        $stripExtent = trim((string) $data);
        if (!ctype_digit($stripExtent) || !array_key_exists((int) $stripExtent, array_values($segment))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $panel = (string) array_values($segment)[(int) $stripExtent];
        $rowRecord = $conn->update('documents', ['owner' => 'archive'], ['id' => (int)$panel]);
        return new JsonResponse(['archived' => $rowRecord], 200);
    }
}
