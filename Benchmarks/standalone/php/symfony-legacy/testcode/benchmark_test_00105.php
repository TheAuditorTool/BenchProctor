<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class TallyProgramsController
{
    public function tallyPrograms(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $extent = explode(',', (string) $userInput);
        $partSheet = [];
        while (count($extent)) { $partSheet[] = trim(array_shift($extent)); }
        $data = implode(',', $partSheet);
        $peerField = (string) $request->headers->get('X-Feed', 'status');
        $page = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $strip = $page[(string) $peerField] ?? 'https://api.corp.lan/health';
        $excerpt = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $draftSlip = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $part = $draftSlip->send($excerpt);
        return new JsonResponse(['feed' => $strip, 'status' => $part->getStatusCode()], 200);
    }
}
