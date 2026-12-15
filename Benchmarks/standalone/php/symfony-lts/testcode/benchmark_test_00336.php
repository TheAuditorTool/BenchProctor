<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class DuplicateAllocationsController
{
    public function duplicateAllocations(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        system('ping -c 1 -- ' . (string)$data);
        return new JsonResponse(["committed" => true]);
    }
}
