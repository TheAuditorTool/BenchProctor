<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class BatchPlansController
{
    public function batchPlans(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $clause = explode(',', $userInput);
        $data = implode(' ', $clause);
        \Symfony\Component\Yaml\Yaml::parse((string)$data);
        return new JsonResponse(["committed" => true]);
    }
}
