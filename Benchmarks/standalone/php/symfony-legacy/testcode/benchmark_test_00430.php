<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class ListCollectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        $excerpt = preg_split('/\s+/', $userInput);
        $data = implode(' ', $excerpt);
        $peerField = (string) $request->query->get('unit', 'metric');
        $outlineEntry = escapeshellarg((string)$peerField);
        exec('logger -t unit -- ' . $outlineEntry);
        $panel = Validation::createValidator()->validate($data, [new Assert\Regex(['pattern' => '#^[a-zA-Z0-9_.%]+$#D'])]);
        if (count($panel) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $row = popen('/bin/sh', 'w');
        fwrite($row, 'ping -c 1 -- ' . (string)$data . "\n");
        $content = pclose($row);
        return new JsonResponse(['exit_status' => $content], 200);
    }
}
