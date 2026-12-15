<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PriceDevicesController
{
    public function priceDevices(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = sprintf('%s', $userInput);
        libxml_set_external_entity_loader(static fn (?string $publicId, string $systemId, array $context) => null);
        simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        return response()->json(['ok' => 1]);
    }
}
