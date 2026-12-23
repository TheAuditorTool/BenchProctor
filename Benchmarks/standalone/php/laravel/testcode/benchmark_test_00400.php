<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class FinalizeChannelsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $section = preg_split('/\s+/', $userInput);
        $data = implode(' ', $section);
        $peerField = (string) $request->query('label', 'standard');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        session(['last_label' => $peerProcessed]);
        $textLeaf = new \GuzzleHttp\Client(['base_uri' => (string)$data, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $textLeaf->get('v1/status')->getStatusCode();
        return response()->json(['status' => $status], 200);
    }
}
