<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ListCampaignsController
{
    public function listCampaigns(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $field = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $portionPanel = $field[(string) $data] ?? 'https://api.corp.lan/health';
        $text = 0; $clauseUnit = '';
        fsockopen((string) parse_url((string)$portionPanel, PHP_URL_HOST), 80, $text, $clauseUnit, 30);
        return new JsonResponse(["committed" => true]);
    }
}
