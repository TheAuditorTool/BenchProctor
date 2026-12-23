<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ResumeLessonsController
{
    public function resumeLessons(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        $posting = crc32((string)$data);
        $digest = sprintf('%08x', $posting);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
