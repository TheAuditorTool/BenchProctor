<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ExtendCampaignsController
{
    #[Route(path: '/campaigns/extend', name: 'campaigns_extend', methods: ['POST'])]
    public function extendCampaigns(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $outlineStack = escapeshellarg((string)$data);
        system('ping -c 1 -- ' . (string)$outlineStack);
        return new JsonResponse(["committed" => true]);
    }
}
