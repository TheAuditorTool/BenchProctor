<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PlanShipmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $title = explode(',', $userInput);
        $data = implode(' ', $title);
        $digest = hash('sha256', (string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
