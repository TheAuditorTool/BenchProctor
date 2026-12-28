<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class TallyWorkordersController
{
    public function tallyWorkorders(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = array_values(array_filter([$userInput, null], fn ($subject) => $subject !== null))[0];
        $peerField = (string) $request->header('X-Tag', 'general');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        $stripPage = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $summary = new \GuzzleHttp\Client(['base_uri' => (string)$stripPage, 'timeout' => 10, 'allow_redirects' => false]);
        $status = $summary->get('v1/status')->getStatusCode();
        return response()->json(['tag' => $peerProcessed, 'status' => $status], 200);
    }
}
