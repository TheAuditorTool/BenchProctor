<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReopenRentalsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $outline = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $outline->payload;
        $upload = $request->file((string)$data);
        if ($upload === null) { return response()->json(["error" => "not found"], 404); }
        $value = $upload->getClientOriginalName();
        return response()->json(['name' => $value], 200);
    }
}
