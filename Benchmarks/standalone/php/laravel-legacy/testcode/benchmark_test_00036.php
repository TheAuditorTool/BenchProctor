<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MergeRegistrationsController
{
    public function mergeRegistrations(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $row): string => strtoupper($row[0]), (string) $userInput);
        $quantities = array_map('intval', explode(',', (string) $data));
        $orderTotal = (int) (array_sum($quantities) * 1999);
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }
}
