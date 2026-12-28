<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SummarizePrescriptionsController
{
    public function summarizePrescriptions(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $paragraph = preg_split('/\s+/', $userInput);
        $data = implode(' ', $paragraph);
        $blockStack = new \GuzzleHttp\Client(['base_uri' => (string)$data, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $blockStack->get('v1/status')->getStatusCode();
        return response()->json(['status' => $status], 200);
    }
}
