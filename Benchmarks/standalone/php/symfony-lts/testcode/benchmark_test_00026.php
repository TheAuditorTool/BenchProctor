<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'accounts_', path: '/accounts')]
class FinalizeAccountsController
{
    #[Route('/finalize', methods: ['POST'])]
    public function finalizeAccounts(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $segment = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $segment->value();
        $peerField = (string) $request->query->get('next', '/orders');
        $sampleStrip = (string) $peerField;
        if (!str_starts_with($sampleStrip, '/') || str_starts_with($sampleStrip, '//') || str_contains($sampleStrip, '\\') || preg_match('/[\x00-\x20]/', $sampleStrip)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $request->getSession()->set('last_next', $sampleStrip);
        $sample = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$data, ENT_QUOTES, 'UTF-8') . '">';
        return new Response($sample, 200, ['Content-Type' => 'text/html']);
    }
}
