<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/benefits/price', methods: ['POST'])]
class PriceBenefitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $data = "{$userInput}";
        $caption = (string) $request->query->get('caption', '');
        if ($caption !== '') { return new Response(\Parsedown::instance()->setSafeMode(true)->text($caption), 200, ['Content-Type' => 'text/html']); }
        $processed = \Parsedown::instance()->setSafeMode(true)->text($data);
        ob_start();
        printf('<section class="bio">%s</section>', (string)$processed);
        $html = ob_get_clean();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
