<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'vendors_', path: '/vendors')]
class SummarizeVendorsController
{
    #[Route('/summarize', methods: ['POST'])]
    public function summarizeVendors(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $caption = (string) $request->query->get('caption', '');
        if ($caption !== '') { return new Response((new \HTMLPurifier())->purify($caption), 200, ['Content-Type' => 'text/html']); }
        $processed = (new \HTMLPurifier())->purify($data);
        ob_start();
        printf('<section class="bio">%s</section>', (string)$processed);
        $html = ob_get_clean();
        return new Response($html, 200, ['Content-Type' => 'text/html']);
    }
}
