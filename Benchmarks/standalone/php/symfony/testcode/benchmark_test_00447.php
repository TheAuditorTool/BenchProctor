<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReassignLeasesController
{
    public function reassignLeases(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $digest = md5((string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
