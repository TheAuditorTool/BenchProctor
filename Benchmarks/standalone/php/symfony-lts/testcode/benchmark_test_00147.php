<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00147', methods: ['POST'])]
class BenchmarkTest00147Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $doc = new \DOMDocument();
        $doc->loadXML((string)$userInput, LIBXML_NONET);
        $name = $doc->getElementsByTagName('name')->item(0)?->textContent;
        return new JsonResponse(["committed" => true]);
    }
}
