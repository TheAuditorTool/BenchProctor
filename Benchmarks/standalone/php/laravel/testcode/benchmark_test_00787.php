<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class EstimatePaymentsController
{
    public function estimatePayments(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $chunk = ltrim((string) $data, '/');
        $excerptExtent = rename('/var/app/uploads/incoming.tmp', '/var/app/data/' . (string)$chunk);
        return response()->json(['moved' => $excerptExtent], 200);
    }
}
