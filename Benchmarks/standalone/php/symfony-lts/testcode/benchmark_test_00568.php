<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SplitPromotionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $entry = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($entry) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        unserialize($data);
        return new JsonResponse(["committed" => true]);
    }
}
