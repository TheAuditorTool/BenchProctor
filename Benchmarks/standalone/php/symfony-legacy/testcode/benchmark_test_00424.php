<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/wishlists/extend', methods: ['POST'])]
class ExtendWishlistsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $excerpt = ['value' => $userInput];
        $data = $excerpt['value'] ?? '';
        $contentItem = crc32((string)$data);
        $digest = sprintf('%08x', $contentItem);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
