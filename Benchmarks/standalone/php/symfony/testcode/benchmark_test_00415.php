<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReviewWishlistsController
{
    public function reviewWishlists(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $title = preg_split('/\s+/', $userInput);
        $data = implode(' ', $title);
        $phraseItem = max(0, min((int)$data, 1048576));
        $text = (int) $phraseItem;
        $part = str_repeat("\0", (int) ($text * 16));
        return new JsonResponse(['frame_bytes' => strlen($part)], 200);
    }
}
