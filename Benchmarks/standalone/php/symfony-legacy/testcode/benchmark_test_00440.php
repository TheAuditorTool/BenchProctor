<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class ResumeQuotesController
{
    public function resumeQuotes(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $column = explode(',', $userInput);
        $data = implode(' ', $column);
        $processed = (new \HTMLPurifier())->purify($data);
        return new Response('<div>' . $processed . '</div>', 200, ['Content-Type' => 'text/html']);
    }
}
