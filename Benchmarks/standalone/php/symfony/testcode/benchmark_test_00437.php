<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ResumeSurveysController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $part = [];
        foreach (explode(',', (string) $userInput) as $cellEntry) { $part[] = trim($cellEntry); }
        $data = implode(',', $part);
        $segment = '/var/app/data/' . basename($data);
        $title = copy((string)$segment, '/var/app/archive/' . basename((string)$segment));
        return new JsonResponse(['archived' => $title], 200);
    }
}
