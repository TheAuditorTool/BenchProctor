<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'transfers_', path: '/transfers')]
class MergeTransfersController
{
    #[Route('/merge', methods: ['POST'])]
    public function mergeTransfers(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        $catalog = new \DOMDocument();
        $catalog->loadXML('<plans><plan xml:id="free" quota="100"/><plan xml:id="team" quota="5000"/></plans>');
        $plan = $catalog->getElementById((string)$data);
        $quota = (int) ($plan?->getAttributeNode('quota')->value ?? 0);
        return new JsonResponse(['quota' => $quota], 200);
    }
}
