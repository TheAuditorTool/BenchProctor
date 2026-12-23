<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PublishTasksController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $remark): string => strtoupper($remark[0]), (string) $userInput);
        $itemPart = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $outline = $itemPart->post((string)$data, ['json' => ['event' => 'export.ready']]);
        return new JsonResponse(['delivered' => $outline->getStatusCode()], 200);
    }
}
