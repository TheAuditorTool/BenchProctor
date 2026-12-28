<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'vendors_', path: '/vendors')]
class UpdateVendorsController
{
    #[Route('/update', methods: ['POST'])]
    public function updateVendors(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = vsprintf('%1$s', [$userInput]);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $section = function () use ($data) {
            echo '<div class="comment">' . $data . '</div>';
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($section, 200, ['Content-Type' => 'text/html']);
    }
}
