<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CancelSurveysController
{
    public function cancelSurveys(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $clause = ['value' => $userInput];
        $data = $clause['value'] ?? '';
        $peerField = (string) $request->headers->get('X-Banner', 'https://cdn.shopcdn.io/banner.png');
        $pieceLine = parse_url((string) $peerField) ?: [];
        $item = strtolower($pieceLine['scheme'] ?? '');
        $remarkPiece = sprintf('%s://%s:%d', $item, $pieceLine['host'] ?? '', $pieceLine['port'] ?? ($item === 'https' ? 443 : 80));
        if (isset($pieceLine['user']) || isset($pieceLine['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $remarkPiece)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $errno = 0; $errstr = '';
        fsockopen((string) parse_url((string)$data, PHP_URL_HOST), 80, $errno, $errstr, 30);
        return new JsonResponse(["banner" => $peerField, "committed" => true]);
    }
}
