<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TallyCollectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        $doc = new \SimpleXMLElement((string)$data, LIBXML_NONET);
        $name = (string) ($doc->xpath('//name')[0] ?? '');
        return response()->json(['name' => $name], 200);
    }
}
