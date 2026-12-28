<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/projects/detail', methods: ['POST'])]
class DetailProjectsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $item = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $cellSlip = $item[(string) $data] ?? 'https://api.corp.lan/health';
        $errno = 0; $errstr = '';
        fsockopen((string) parse_url((string)$cellSlip, PHP_URL_HOST), 80, $errno, $errstr, 30);
        return new JsonResponse(["committed" => true]);
    }
}
