<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class NotifyKitsController
{
    public function notifyKits(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $digest = hash('md5', (string)$userInput);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
