<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class CreateVehiclesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        [$data] = explode("\0", (string) $userInput, 2);
        return new Response('<div>' . $data . '</div>', 200, ['Content-Type' => 'text/html']);
    }
}
