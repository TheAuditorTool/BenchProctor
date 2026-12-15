<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishInvoicesController
{
    public function publishInvoices(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $_coerced = (float)$userInput;
        $processed = $_coerced;
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $email = $xpath->evaluate("string(//user[@id='" . $processed . "']/email)");
        return response()->json(['email' => $email], 200);
    }
}
