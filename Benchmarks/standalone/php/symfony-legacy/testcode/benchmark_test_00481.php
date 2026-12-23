<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class MergeCampaignsController
{
    public function mergeCampaigns(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->query->get('utility', 'ls');
        if (!in_array((string)$peerField, ['ls', 'cat', 'date', 'whoami'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $panel = escapeshellarg((string)$data);
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$panel);
        return new JsonResponse(["utility" => $peerField, "committed" => true]);
    }
}
