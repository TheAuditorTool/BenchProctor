<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/rewards/merge', methods: ['POST'])]
class MergeRewardsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $parts = [];
        foreach (explode(',', (string) $userInput) as $token) { $parts[] = trim($token); }
        $data = implode(',', $parts);
        $caption = (string) $request->query->get('caption', '');
        if ($caption !== '') { return new Response((new \HTMLPurifier())->purify($caption), 200, ['Content-Type' => 'text/html']); }
        ob_start();
        printf('<section class="bio">%s</section>', (string)$data);
        $html = ob_get_clean();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
