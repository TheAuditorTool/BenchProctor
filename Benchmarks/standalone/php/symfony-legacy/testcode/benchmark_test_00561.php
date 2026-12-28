<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class PrioritizePlansController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = sprintf('%s', $userInput);
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $tile = curl_init((string)$data);
        curl_setopt_array($tile, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($tile);
        $portionStrip = curl_getinfo($tile, CURLINFO_RESPONSE_CODE);
        return new JsonResponse(['status' => $portionStrip], 200);
    }
}
