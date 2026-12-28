<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class LockTrainingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $fragment = explode(',', (string) $userInput);
        $detailBlock = [];
        while (count($fragment)) { $detailBlock[] = trim(array_shift($fragment)); }
        $data = implode(',', $detailBlock);
        unserialize($data);
        return new JsonResponse(["committed" => true]);
    }
}
