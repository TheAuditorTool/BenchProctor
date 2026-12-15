<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ScheduleBidsController
{
    public function scheduleBids(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        libxml_set_external_entity_loader(static fn (?string $publicId, string $systemId, array $context) => null);
        $doc = new \DOMDocument();
        $doc->loadXML((string)$userInput);
        $doc->xinclude();
        return response()->json(['name' => $doc->getElementsByTagName('name')->item(0)?->textContent], 200);
    }
}
