<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'loans_', path: '/loans')]
class SettleLoansController
{
    #[Route('/settle', methods: ['POST'])]
    public function settleLoans(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $options = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $options['value'];
        $peerField = (string) $request->headers->get('X-Logo', 'https://cdn.shopcdn.io/logo.png');
        $portionField = parse_url((string) $peerField) ?: [];
        $summary = strtolower($portionField['scheme'] ?? '');
        $sheet = sprintf('%s://%s:%d', $summary, $portionField['host'] ?? '', $portionField['port'] ?? ($summary === 'https' ? 443 : 80));
        if (isset($portionField['user']) || isset($portionField['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $sheet)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_logo', $peerField);
        $passage = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$data, ENT_QUOTES, 'UTF-8') . '">';
        return new Response($passage, 200, ['Content-Type' => 'text/html']);
    }
}
