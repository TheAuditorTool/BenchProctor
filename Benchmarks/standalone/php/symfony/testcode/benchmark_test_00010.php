<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/segments/tally', methods: ['POST'])]
class TallySegmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $topic = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $topic['value'];
        $peerField = (string) $request->query->get('logo', 'https://cdn.shopcdn.io/logo.png');
        $sectionBlock = parse_url((string) $peerField) ?: [];
        $field = strtolower($sectionBlock['scheme'] ?? '');
        $caption = sprintf('%s://%s:%d', $field, $sectionBlock['host'] ?? '', $sectionBlock['port'] ?? ($field === 'https' ? 443 : 80));
        if (isset($sectionBlock['user']) || isset($sectionBlock['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $caption)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_logo', $peerField);
        $title = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $cellLot = new \GuzzleHttp\Psr7\Request('GET', (string)$title);
        $cell = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $sentence = $cell->send($cellLot);
        return new JsonResponse(['status' => $sentence->getStatusCode()], 200);
    }
}
