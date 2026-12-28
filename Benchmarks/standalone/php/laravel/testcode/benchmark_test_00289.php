<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReopenMenusController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        $pieceBatch = ['value' => $userInput];
        $data = $pieceBatch['value'] ?? '';
        $captionLeaf = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $postingLine = $captionLeaf[(string) $data] ?? '/';
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$postingLine);
        return $response;
    }
}
