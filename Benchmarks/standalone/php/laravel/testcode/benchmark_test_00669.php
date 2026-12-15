<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewDevicesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = vsprintf('%1$s', [$userInput]);
        $partner = new \GuzzleHttp\Client(['base_uri' => (string)$data, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $partner->get('v1/status')->getStatusCode();
        return response()->json(['status' => $status], 200);
    }
}
