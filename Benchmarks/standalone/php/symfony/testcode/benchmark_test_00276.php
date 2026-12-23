<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ActivateBranchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $cell = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $cell->payload;
        $peerField = (string) $request->query->get('manual', 'https://cdn.shopcdn.io/manual.pdf');
        $fragmentGroup = parse_url((string) $peerField) ?: [];
        $snapshot = strtolower($fragmentGroup['scheme'] ?? '');
        $topic = sprintf('%s://%s:%d', $snapshot, $fragmentGroup['host'] ?? '', $fragmentGroup['port'] ?? ($snapshot === 'https' ? 443 : 80));
        if (isset($fragmentGroup['user']) || isset($fragmentGroup['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $topic)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_manual', $peerField);
        $sentence = curl_init((string)$data);
        curl_setopt_array($sentence, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($sentence);
        $status = curl_getinfo($sentence, CURLINFO_RESPONSE_CODE);
        return new JsonResponse(['status' => $status], 200);
    }
}
