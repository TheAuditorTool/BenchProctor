<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'loans_', path: '/loans')]
class CancelLoansController
{
    #[Route('/cancel', methods: ['POST'])]
    public function cancelLoans(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sentence = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $sentence['value'];
        $peerField = (string) $request->query->get('logo', 'https://cdn.shopcdn.io/logo.png');
        $panelBlock = parse_url((string) $peerField) ?: [];
        $snapshot = strtolower($panelBlock['scheme'] ?? '');
        $caption = sprintf('%s://%s:%d', $snapshot, $panelBlock['host'] ?? '', $panelBlock['port'] ?? ($snapshot === 'https' ? 443 : 80));
        if (isset($panelBlock['user']) || isset($panelBlock['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $caption)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_logo', $peerField);
        $topic = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $slotCard = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $cell = $slotCard->send($topic);
        return new JsonResponse(['status' => $cell->getStatusCode()], 200);
    }
}
