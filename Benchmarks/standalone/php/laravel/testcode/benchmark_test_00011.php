<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinTenantsController
{
    public function pinTenants(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $page = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $page->payload;
        $fieldColumn = str_replace('../', '', (string) $data);
        file_put_contents('/var/uploads/' . $fieldColumn, 'data');
        return response()->json(['ok' => 1]);
    }
}
