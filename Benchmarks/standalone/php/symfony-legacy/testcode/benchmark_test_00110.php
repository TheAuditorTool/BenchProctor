<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Routing\Annotation\Route;

class DetailPrescriptionsController
{
    #[Route(path: '/prescriptions/detail', name: 'prescriptions_detail', methods: ['POST'])]
    public function detailPrescriptions(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $posting = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $posting->value();
        $peerField = (string) $request->headers->get('X-Manual', 'https://cdn.shopcdn.io/manual.pdf');
        $cardEntry = parse_url((string) $peerField) ?: [];
        $content = strtolower($cardEntry['scheme'] ?? '');
        $draft = sprintf('%s://%s:%d', $content, $cardEntry['host'] ?? '', $cardEntry['port'] ?? ($content === 'https' ? 443 : 80));
        if (isset($cardEntry['user']) || isset($cardEntry['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $draft)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_manual', $peerField);
        return new RedirectResponse($data);
    }
}
