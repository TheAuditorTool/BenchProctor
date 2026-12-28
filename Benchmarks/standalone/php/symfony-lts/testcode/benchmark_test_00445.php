<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SplitCreditsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        $topic = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $topic['value'];
        $users = simplexml_load_file('/var/app/data/users.xml');
        $matches = $users->xpath("//user[@name='" . $data . "']");
        return new JsonResponse(['users' => $matches ?: []], 200);
    }
}
