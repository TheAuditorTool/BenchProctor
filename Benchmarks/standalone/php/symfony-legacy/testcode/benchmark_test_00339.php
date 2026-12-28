<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ListProgramsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = str_replace("\0", '', $userInput);
        error_log('action=' . (string)$data . PHP_EOL, 3, '/var/log/app/actions.log');
        return new JsonResponse(["committed" => true]);
    }
}
