<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class PlanAssetsController
{
    public function planAssets(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $field = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $field['value'];
        $peerField = (string) $request->headers->get('X-Panel', 'status');
        $remarkLot = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $sentence = $remarkLot[(string) $peerField] ?? 'https://api.corp.lan/health';
        $title = 0; $cell = '';
        fsockopen((string) parse_url((string)$data, PHP_URL_HOST), 80, $title, $cell, 30);
        return new JsonResponse(["panel" => $sentence, "committed" => true]);
    }
}
