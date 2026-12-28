<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'accounts_', path: '/accounts')]
class ScheduleAccountsController
{
    #[Route('/schedule', methods: ['POST'])]
    public function scheduleAccounts(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $detail = ['value' => $userInput];
        $data = $detail['value'] ?? '';
        $peerField = (string) $request->headers->get('X-Banner', 'https://cdn.shopcdn.io/banner.png');
        $subjectBatch = parse_url((string) $peerField) ?: [];
        $tile = strtolower($subjectBatch['scheme'] ?? '');
        $title = sprintf('%s://%s:%d', $tile, $subjectBatch['host'] ?? '', $subjectBatch['port'] ?? ($tile === 'https' ? 443 : 80));
        if (isset($subjectBatch['user']) || isset($subjectBatch['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $title)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $errno = 0; $errstr = '';
        fsockopen((string) parse_url((string)$data, PHP_URL_HOST), 80, $errno, $errstr, 30);
        return new JsonResponse(["banner" => $peerField, "committed" => true]);
    }
}
