<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class LockPackagesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $summary = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $summary['value'];
        $content = file_get_contents('/var/app/data/' . (string)$data);
        return new JsonResponse(['content' => $content], 200);
    }
}
