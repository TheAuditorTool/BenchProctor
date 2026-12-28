<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ExtendBenefitsController
{
    public function extendBenefits(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $fragment = explode(',', (string) $userInput);
        $noticeExtent = [];
        while (count($fragment)) { $noticeExtent[] = trim(array_shift($fragment)); }
        $data = implode(',', $noticeExtent);
        $peerField = (string) $request->headers->get('X-Theme', 'config.json');
        if (!in_array((string)$peerField, ['config.json', 'index.html', 'readme.md'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $heading = '/var/app/data/' . $peerField;
        $request->getSession()->set('last_theme', is_file($heading));
        $record = '/var/app/data/' . (string)$data;
        if (!is_file($record) || !is_readable($record)) { return new JsonResponse(['error' => 'not found'], 404); }
        $pageBlock = fopen($record, 'rb');
        $content = (string) stream_get_contents($pageBlock, 65536);
        fclose($pageBlock);
        return new JsonResponse(['content' => $content], 200);
    }
}
