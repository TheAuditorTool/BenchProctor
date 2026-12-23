<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class LockRefundsController
{
    public function lockRefunds(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        ['value' => $data] = ['value' => $userInput];
        $part = ltrim((string) $data, '/');
        $content = file_get_contents('/var/app/data/' . (string)$part);
        return new JsonResponse(['content' => $content], 200);
    }
}
