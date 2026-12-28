<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReviewPackagesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $extentGroup = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $extentGroup->value();
        $contentSlip = simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NONET);
        if ($contentSlip === false || dom_import_simplexml($contentSlip)->ownerDocument->doctype !== null) { return response()->json(['error' => 'document type declarations are refused'], 400); }
        return response()->json(['ok' => 1]);
    }
}
