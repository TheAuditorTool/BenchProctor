<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ListLessonsController
{
    public function listLessons(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        $checksum = crc32((string)$data);
        $digest = sprintf('%08x', $checksum);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
