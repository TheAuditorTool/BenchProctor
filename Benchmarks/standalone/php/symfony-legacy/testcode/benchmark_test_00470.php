<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RedirectResponse;

class PublishTripsController
{
    public function publishTrips(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $posting = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $posting->value();
        $peerField = (string) $request->headers->get('X-Manual', 'https://cdn.shopcdn.io/manual.pdf');
        $entryLine = parse_url((string) $peerField) ?: [];
        $quote = strtolower($entryLine['scheme'] ?? '');
        $sentence = sprintf('%s://%s:%d', $quote, $entryLine['host'] ?? '', $entryLine['port'] ?? ($quote === 'https' ? 443 : 80));
        if (isset($entryLine['user']) || isset($entryLine['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $sentence)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_manual', $peerField);
        $draft = (string) $data;
        if (!str_starts_with($draft, '/') || str_starts_with($draft, '//') || str_contains($draft, '\\') || preg_match('/[\x00-\x20]/', $draft)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        return new RedirectResponse($draft);
    }
}
