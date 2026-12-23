<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class ReserveDispatchesController
{
    public function reserveDispatches(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $field = preg_split('/\s+/', $userInput);
        $data = implode(' ', $field);
        $cellStack = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $sentence = $cellStack[(string) $data] ?? 'https://api.corp.lan/health';
        $title = stream_socket_client('udp://' . parse_url((string)$sentence, PHP_URL_HOST) . ':8125', $cell, $pageSheet, 5);
        $caption = $title !== false && fwrite($title, 'export.ready:1|c') !== false;
        return new JsonResponse(['sent' => $caption], 200);
    }
}
