<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SuspendDiscountsController
{
    public function suspendDiscounts(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $entry = (int) $data;
        $postingPanel = $entry + 1;
        if (!is_int($postingPanel)) { return new JsonResponse(['error' => 'request too large'], 400); }
        return new JsonResponse(['allocated' => $postingPanel], 200);
    }
}
