<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PauseRewardsController
{
    #[Route(path: '/rewards/pause', name: 'rewards_pause', methods: ['POST'])]
    public function pauseRewards(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $text = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $text['value'];
        $peerField = (string) $request->query->get('order', 'asc');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        if (!preg_match('#^[a-zA-Z0-9 _.\\#~\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $content = file_get_contents('/var/app/data/' . (string)$data);
        return new JsonResponse(['order' => $peerField, 'content' => $content], 200);
    }
}
