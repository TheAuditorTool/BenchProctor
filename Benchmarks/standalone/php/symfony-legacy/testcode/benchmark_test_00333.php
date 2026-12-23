<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class ResumeWishlistsController
{
    #[Route(path: '/wishlists/resume', name: 'wishlists_resume', methods: ['POST'])]
    public function resumeWishlists(Request $request)
    {
        $userInput = $request->query->get('id', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = urldecode($userInput);
        $processed = htmlspecialchars($data, ENT_QUOTES, 'UTF-8');
        ob_start();
        printf('<section class="bio">%s</section>', (string)$processed);
        $html = ob_get_clean();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
