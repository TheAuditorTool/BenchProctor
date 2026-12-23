<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class MergeRewardsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $sentence = explode(',', $userInput);
        $data = implode(' ', $sentence);
        $digest = md5((string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
