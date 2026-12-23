<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SubmitClinicsController
{
    public function submitClinics(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = vsprintf('%1$s', [$userInput]);
        $detail = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $fragmentLot = $detail[(string) $data] ?? 'https://api.corp.lan/health';
        $text = new \GuzzleHttp\Client(['base_uri' => (string)$fragmentLot, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $text->get('v1/status')->getStatusCode();
        return response()->json(['status' => $status], 200);
    }
}
