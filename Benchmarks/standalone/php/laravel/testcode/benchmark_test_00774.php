<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmInvoicesController
{
    public function confirmInvoices(Request $request)
    {
        $userInput = $request->json('payload', '');
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $quantities = array_map('intval', explode(',', (string) $data));
        $orderTotal = (int) (array_sum($quantities) * 1999);
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }
}
