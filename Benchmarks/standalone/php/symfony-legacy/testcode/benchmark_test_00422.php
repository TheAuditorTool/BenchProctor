<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class NotifyEstimatesController
{
    public function notifyEstimates(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $excerpt = explode(',', (string) $userInput);
        $paragraphPage = [];
        while (count($excerpt)) { $paragraphPage[] = trim(array_shift($excerpt)); }
        $data = implode(',', $paragraphPage);
        $peerField = (string) $request->query->get('label', 'standard');
        if (!preg_match('#^[a-zA-Z0-9 _.%\\-]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $listing = (float)$data;
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$listing . "\n", FILE_APPEND);
        return new JsonResponse(["label" => $peerField, "committed" => true]);
    }
}
