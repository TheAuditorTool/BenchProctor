<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RestoreTeamsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $section = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $textLot = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $item = $textLot->post((string)$section, ['json' => ['event' => 'export.ready']]);
        return response()->json(['delivered' => $item->getStatusCode()], 200);
    }
}
