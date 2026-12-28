<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class TrackPayoutsController
{
    public function trackPayouts(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $part = preg_split('/\s+/', $userInput);
        $data = implode(' ', $part);
        unserialize($data);
        return new JsonResponse(["committed" => true]);
    }
}
