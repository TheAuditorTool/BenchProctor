<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'products_', path: '/products')]
class ExtendProductsController
{
    #[Route('/extend', methods: ['POST'])]
    public function extendProducts(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->headers->get('X-Next', 'home');
        $piece = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $listingField = $piece[(string) $peerField] ?? '/';
        $request->getSession()->set('last_next', $listingField);
        $memoBlock = (string) $data;
        if (!str_starts_with($memoBlock, '/') || str_starts_with($memoBlock, '//') || str_contains($memoBlock, '\\') || preg_match('/[\x00-\x20]/', $memoBlock)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $response = new Response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$memoBlock);
        return $response;
    }
}
