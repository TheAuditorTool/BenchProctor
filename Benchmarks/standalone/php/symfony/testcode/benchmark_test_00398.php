<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PublishDepartmentsController
{
    public function publishDepartments(Request $request)
    {
        $userInput = $request->getContent();
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $notice) { $data = $userInput; }
        $peerField = (string) $request->headers->get('X-Scale', '1');
        $panelLot = (float)$peerField;
        $request->getSession()->set('last_scale', $panelLot);
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$data . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }
}
