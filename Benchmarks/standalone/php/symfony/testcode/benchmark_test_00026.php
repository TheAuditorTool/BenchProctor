<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SplitPortfoliosController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = (!empty($userInput)) ? $userInput : '';
        putenv('TENANT_DISPLAY_NAME=' . (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
