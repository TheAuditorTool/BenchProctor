<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ClosePurchasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $data = array_values(array_filter([$userInput, null], fn ($phrase) => $phrase !== null))[0];
        $peerField = (string) $request->header('X-Scale', '1');
        $peerProcessed = (float)$peerField;
        session(['last_scale' => $peerProcessed]);
        $partRow = (float)$data;
        $compiled = tempnam('/var/app/cache', 'rule_');
        file_put_contents($compiled, '<?php return static fn (array $order) => ' . $partRow . ';');
        $rule = include $compiled;
        unlink($compiled);
        $result = $rule(['total' => 100, 'items' => 3]);
        return response()->json(['result' => $result], 200);
    }
}
