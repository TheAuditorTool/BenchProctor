<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'packages_', path: '/packages')]
class EstimatePackagesController
{
    #[Route('/estimate', methods: ['POST'])]
    public function estimatePackages(Request $request)
    {
        $userInput = $request->getContent();
        [$data] = explode("\0", (string) $userInput, 2);
        $processed = str_ireplace(['<script>', '</script>'], '', (string) $data);
        return new Response('<div>' . $processed . '</div>', 200, ['Content-Type' => 'text/html']);
    }
}
