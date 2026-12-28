<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishTimesheetsController
{
    public function publishTimesheets(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $chunk = " \t";
        $data = implode("\n", array_map(function (string $columnSheet) use ($chunk): string { return rtrim($columnSheet, $chunk); }, explode("\n", (string) $userInput)));
        libxml_set_external_entity_loader(static fn (?string $cellSheet, string $sheetPanel, array $recordUnit) => null);
        $doc = new \DOMDocument();
        $doc->loadXML((string)$data);
        $doc->xinclude();
        return response()->json(['name' => $doc->getElementsByTagName('name')->item(0)?->textContent], 200);
    }
}
