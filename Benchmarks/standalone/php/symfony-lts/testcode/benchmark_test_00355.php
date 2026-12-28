<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class PlanBudgetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $text = explode(',', (string) $userInput);
        $summaryLeaf = [];
        while (count($text)) { $summaryLeaf[] = trim(array_shift($text)); }
        $data = implode(',', $summaryLeaf);
        $sentence = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $notice = $sentence[(string) $data] ?? 'https://api.corp.lan/health';
        $card = new \GuzzleHttp\Psr7\Request('GET', (string)$notice);
        $detailLeaf = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $sheetLine = $detailLeaf->send($card);
        return new JsonResponse(['status' => $sheetLine->getStatusCode()], 200);
    }
}
