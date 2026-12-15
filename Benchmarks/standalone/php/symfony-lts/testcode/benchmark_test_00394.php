<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PublishUnitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $destinations = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $processed = $destinations[(string) $data] ?? 'https://api.corp.lan/health';
        $metrics = stream_socket_client('udp://' . parse_url((string)$processed, PHP_URL_HOST) . ':8125', $errno, $errstr, 5);
        $sent = $metrics !== false && fwrite($metrics, 'export.ready:1|c') !== false;
        return new JsonResponse(['sent' => $sent], 200);
    }
}
