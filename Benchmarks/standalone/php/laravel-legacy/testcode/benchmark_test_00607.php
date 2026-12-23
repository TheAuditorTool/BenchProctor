<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumeWorkordersController
{
    public function resumeWorkorders(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $panel = [];
        $panel[] = (string) $userInput;
        $data = implode('', $panel);
        $paragraphStack = (float)$data;
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $email = $xpath->evaluate("string(//user[@id='" . $paragraphStack . "']/email)");
        return response()->json(['email' => $email], 200);
    }
}
