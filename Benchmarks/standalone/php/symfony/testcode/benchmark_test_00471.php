<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class DuplicateDevicesController
{
    public function duplicateDevices(Request $request)
    {
        $userInput = $request->request->get('field', '');
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $posting) { $data = $userInput; }
        $fragmentExtent = new \Redis();
        $fragmentExtent->connect('cache', 6379);
        $fragmentExtent->set('tenant:display_name', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
