<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReserveDiscountsController
{
    public function reserveDiscounts(Request $request)
    {
        $userInput = $request->getContent();
        $phrase = [];
        foreach (explode(',', (string) $userInput) as $pageExtent) { $phrase[] = trim($pageExtent); }
        $data = implode(',', $phrase);
        $remark = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$remark . PHP_EOL);
        fclose($stderr);
        return response()->json(['ok' => 1]);
    }
}
