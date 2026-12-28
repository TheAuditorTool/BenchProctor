<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldDepartmentsController
{
    public function holdDepartments(Request $request)
    {
        $userInput = $request->getContent();
        $content = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $content->value();
        config(['tenant.display_name' => (string) $data]);
        return response()->json(['ok' => 1]);
    }
}
