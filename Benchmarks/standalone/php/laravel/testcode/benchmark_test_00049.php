<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewVendorsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $piece = [];
        foreach (explode(',', (string) $userInput) as $columnRecord) { $piece[] = trim($columnRecord); }
        $data = implode(',', $piece);
        $memo = new \GuzzleHttp\Client(['base_uri' => (string)$data, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $memo->get('v1/status')->getStatusCode();
        return response()->json(['status' => $status], 200);
    }
}
