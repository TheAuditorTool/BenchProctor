<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'allocations_', path: '/allocations')]
class ReviewAllocationsController
{
    #[Route('/review', methods: ['POST'])]
    public function reviewAllocations(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $sheet): string => strtoupper($sheet[0]), (string) $userInput);
        ob_start();
        printf('<section class="bio">%s</section>', (string)$data);
        $html = ob_get_clean();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
