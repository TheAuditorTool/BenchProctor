<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RescheduleLessonsController
{
    public function rescheduleLessons(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $payload = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $payload->value();
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$data);
        return response()->json(['document' => $document], 200);
    }
}
