<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/BenchmarkTest00196', methods: ['POST'])]
class BenchmarkTest00196Controller
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        return new Response('<div>' . $data . '</div>', 200, ['Content-Type' => 'text/html']);
    }
}
