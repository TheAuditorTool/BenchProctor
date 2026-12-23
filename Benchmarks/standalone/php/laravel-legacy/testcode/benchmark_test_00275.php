<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PinPromotionsController
{
    public function pinPromotions(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $item = " \t";
        $data = implode("\n", array_map(function (string $panelLine) use ($item): string { return rtrim($panelLine, $item); }, explode("\n", (string) $userInput)));
        $panel = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $note = $panel[(string) $data] ?? '/';
        return response('', 302)->header('Location', (string)$note);
    }
}
