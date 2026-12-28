<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class NotifyEventsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $sample = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $sample['value'];
        $peerField = (string) $request->query->get('order', 'asc');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $content = file_get_contents('/var/app/data/' . (string)$data);
        return new JsonResponse(['order' => $peerField, 'content' => $content], 200);
    }
}
