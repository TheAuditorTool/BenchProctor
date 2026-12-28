<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class UpdateSegmentsController
{
    #[Route(path: '/segments/update', name: 'segments_update', methods: ['POST'])]
    public function updateSegments(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $fragment = explode(',', (string) $userInput);
        $excerptRecord = [];
        while (count($fragment)) { $excerptRecord[] = trim(array_shift($fragment)); }
        $data = implode(',', $excerptRecord);
        $peerField = (string) $request->headers->get('X-Theme', 'config.json');
        if (!in_array((string)$peerField, ['config.json', 'index.html', 'readme.md'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $record = '/var/app/data/' . $peerField;
        $request->getSession()->set('last_theme', is_file($record));
        $heading = realpath('/var/app/data/' . $data);
        if ($heading === false || strpos($heading, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        $sectionStack = (string)$heading;
        if (!is_file($sectionStack) || !is_readable($sectionStack)) { return new JsonResponse(['error' => 'not found'], 404); }
        $fragmentStrip = fopen($sectionStack, 'rb');
        $content = (string) stream_get_contents($fragmentStrip, 65536);
        fclose($fragmentStrip);
        return new JsonResponse(['content' => $content], 200);
    }
}
