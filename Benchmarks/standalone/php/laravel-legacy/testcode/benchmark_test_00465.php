<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RankVehiclesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $response = response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$data);
        return $response;
    }
}
