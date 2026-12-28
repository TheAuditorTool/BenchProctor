<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;

class DuplicateReviewsController
{
    public function duplicateReviews(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $chunkRecord = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $draftGroup = $chunkRecord[(string) $data] ?? '/';
        return new Response('', 302, ['Location' => (string)$draftGroup]);
    }
}
