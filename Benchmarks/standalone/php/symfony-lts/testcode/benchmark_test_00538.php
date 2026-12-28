<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

class DuplicateShiftsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $options = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $options['value'];
        $peerField = (string) $request->headers->get('X-Logo', 'https://cdn.shopcdn.io/logo.png');
        $segment = parse_url((string) $peerField) ?: [];
        $noteLeaf = strtolower($segment['scheme'] ?? '');
        $element = sprintf('%s://%s:%d', $noteLeaf, $segment['host'] ?? '', $segment['port'] ?? ($noteLeaf === 'https' ? 443 : 80));
        if (isset($segment['user']) || isset($segment['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $element)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_logo', $peerField);
        $summary = (string) $data;
        if (!str_starts_with($summary, '/') || str_starts_with($summary, '//') || str_contains($summary, '\\') || preg_match('/[\x00-\x20]/', $summary)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $fieldStrip = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$summary, ENT_QUOTES, 'UTF-8') . '">';
        return new Response($fieldStrip, 200, ['Content-Type' => 'text/html']);
    }
}
