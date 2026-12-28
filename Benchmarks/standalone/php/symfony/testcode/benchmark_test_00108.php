<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'prices_', path: '/prices')]
class NotifyPricesController
{
    #[Route('/notify', methods: ['POST'])]
    public function notifyPrices(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        $summary = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $summary->value();
        $captionStrip = (float)$data;
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $email = $xpath->evaluate("string(//user[@id='" . $captionStrip . "']/email)");
        return new JsonResponse(['email' => $email], 200);
    }
}
