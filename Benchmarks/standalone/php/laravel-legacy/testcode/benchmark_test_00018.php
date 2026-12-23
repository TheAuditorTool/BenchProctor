<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ShowPatientsController
{
    public function showPatients(Request $request)
    {
        $userInput = $request->header('Accept', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = vsprintf('%1$s', [$userInput]);
        $passage = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $sentencePanel = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $fragment = $sentencePanel->send($passage);
        return response()->json(['status' => $fragment->getStatusCode()], 200);
    }
}
