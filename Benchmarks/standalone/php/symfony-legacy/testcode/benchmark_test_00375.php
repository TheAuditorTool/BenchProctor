<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class CancelWishlistsController
{
    #[Route(path: '/wishlists/cancel', name: 'wishlists_cancel', methods: ['POST'])]
    public function cancelWishlists(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $snapshot = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $snapshot->value();
        $outlineLeaf = str_replace('../', '', (string) $data);
        unlink('/var/app/data/' . $outlineLeaf);
        return new JsonResponse(["committed" => true]);
    }
}
