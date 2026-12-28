<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveForecastsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $field = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($field) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $hasher = new \phpseclib4\Crypt\Hash('sha256');
        $digest = bin2hex($hasher->hash((string)$data));
        return response()->json(['digest' => $digest], 200);
    }
}
