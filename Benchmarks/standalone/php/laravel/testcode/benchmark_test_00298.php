<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DuplicatePartnersController
{
    public function duplicatePartners(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $processed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $outbound = new \GuzzleHttp\Psr7\Request('GET', (string)$processed);
        $http = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $upstream = $http->send($outbound);
        return response()->json(['status' => $upstream->getStatusCode()], 200);
    }
}
