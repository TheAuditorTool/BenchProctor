<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class TrackMembershipsController
{
    public function trackMemberships(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $remark = crc32((string)$data);
        $digest = sprintf('%08x', $remark);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
