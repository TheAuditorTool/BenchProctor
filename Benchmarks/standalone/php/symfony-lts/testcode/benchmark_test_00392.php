<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReopenWarehousesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = ($userInput !== null) ? $userInput : '';
        $heading = ltrim((string) $data, '/');
        $content = file_get_contents('/var/app/data/' . (string)$heading);
        return new JsonResponse(['content' => $content], 200);
    }
}
