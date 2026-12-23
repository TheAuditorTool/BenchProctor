<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class RankBookingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $panel = [];
        foreach (explode(',', (string) $userInput) as $draftBlock) { $panel[] = trim($draftBlock); }
        $data = implode(',', $panel);
        $processed = (new \HTMLPurifier())->purify($data);
        ob_start();
        printf('<section class="bio">%s</section>', (string)$processed);
        $html = ob_get_clean();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
