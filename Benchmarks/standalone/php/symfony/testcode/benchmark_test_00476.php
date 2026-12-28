<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class ConfirmRatingsController
{
    #[Route(path: '/ratings/confirm', name: 'ratings_confirm', methods: ['POST'])]
    public function confirmRatings(Request $request)
    {
        $userInput = $request->getContent();
        $sample = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $sample->value();
        $peerField = (string) $request->headers->get('X-Scale', '1');
        $remarkLeaf = (float)$peerField;
        putenv('TENANT_DISPLAY_NAME=' . (string) $data);
        return new JsonResponse(["scale" => $remarkLeaf, "committed" => true]);
    }
}
