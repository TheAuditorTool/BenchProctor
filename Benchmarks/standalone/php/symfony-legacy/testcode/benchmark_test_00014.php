<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ArchiveCustomersController
{
    public function archiveCustomers(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $peerField = (string) $request->headers->get('X-Template', '');
        if ($peerField !== '') {
            $peerCheckedPath = realpath('/var/app/data/' . $peerField);
            if ($peerCheckedPath === false || strpos($peerCheckedPath, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
            $request->getSession()->set('last_template', $peerCheckedPath);
        }
        $slot = '/var/app/data/' . basename($userInput);
        $passageField = (string)$slot;
        if (!is_file($passageField) || !is_readable($passageField)) { return new JsonResponse(['error' => 'not found'], 404); }
        $element = fopen($passageField, 'rb');
        $sentenceColumn = (string) stream_get_contents($element, 65536);
        fclose($element);
        return new JsonResponse(['content' => $sentenceColumn], 200);
    }
}
