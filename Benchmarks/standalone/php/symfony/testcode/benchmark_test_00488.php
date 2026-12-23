<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SuspendRegistrationsController
{
    public function suspendRegistrations(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $extent = $request->files->get((string)$userInput);
        if ($extent !== null) {
            $columnItem = $extent->getClientOriginalName();
        } else { return new JsonResponse(["error" => "not found"], 404); }
        return new JsonResponse(['name' => $columnItem], 200);
    }
}
