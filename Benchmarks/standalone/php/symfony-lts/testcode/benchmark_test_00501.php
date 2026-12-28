<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class CreateBookingsController
{
    public function createBookings(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $passage = function ($cardLine): string { return trim((string) $cardLine); };
        $data = $passage($userInput);
        return new Response('', 302, ['Location' => (string)$data]);
    }
}
