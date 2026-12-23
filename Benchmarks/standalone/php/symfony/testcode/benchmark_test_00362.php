<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class CreatePortfoliosController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $paragraph = [];
        foreach (explode(',', (string) $userInput) as $contentTile) { $paragraph[] = trim($contentTile); }
        $data = implode(',', $paragraph);
        ob_start();
        printf('<section class="bio">%s</section>', (string)$data);
        $html = ob_get_clean();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
