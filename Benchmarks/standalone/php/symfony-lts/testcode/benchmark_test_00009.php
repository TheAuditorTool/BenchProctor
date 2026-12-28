<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PauseDriversController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $part = " \t";
        $data = implode("\n", array_map(function (string $columnStrip) use ($part): string { return rtrim($columnStrip, $part); }, explode("\n", (string) $userInput)));
        $content = crc32((string)$data);
        $digest = sprintf('%08x', $content);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
