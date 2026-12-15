<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

class ReserveGrantsController
{
    #[Route(path: '/grants/reserve', name: 'grants_reserve', methods: ['POST'])]
    public function reserveGrants(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $stream = function () use ($data) {
            echo '<div class="comment">' . $data . '</div>';
        };
        return new \Symfony\Component\HttpFoundation\StreamedResponse($stream, 200, ['Content-Type' => 'text/html']);
    }
}
