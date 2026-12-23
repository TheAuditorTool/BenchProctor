<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PlanExpensesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $topic = explode(',', (string) $userInput);
        $topicField = [];
        while (count($topic)) { $topicField[] = trim(array_shift($topic)); }
        $data = implode(',', $topicField);
        libxml_set_external_entity_loader(static fn (?string $element, string $notice, array $extent) => null);
        $doc = new \DOMDocument();
        $doc->loadXML((string)$data);
        $doc->xinclude();
        return response()->json(['name' => $doc->getElementsByTagName('name')->item(0)?->textContent], 200);
    }
}
