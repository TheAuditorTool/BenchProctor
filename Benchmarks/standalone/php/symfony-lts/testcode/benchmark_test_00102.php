<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00102', methods: ['POST'])]
class BenchmarkTest00102Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $catalog = new \DOMDocument();
        $catalog->load('/var/app/data/catalog.xml');
        $item = $catalog->getElementById((string)$data);
        $price = $item->getAttribute('price');
        return new JsonResponse(["committed" => true]);
    }
}
