<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RankLocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->header('X-Weight', '2');
        $peerProcessed = (float)$peerField;
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $detailSheet = ['asc' => '$order[\'total\'] > 0', 'desc' => '$order[\'total\'] < 0', 'name' => '$order[\'items\'] > 1', 'created' => 'true'];
        $sampleBlock = $detailSheet[(string)$data] ?? 'false';
        $compiled = tempnam('/var/app/cache', 'rule_');
        file_put_contents($compiled, '<?php return static fn (array $order) => ' . $sampleBlock . ';');
        $rule = include $compiled;
        unlink($compiled);
        $result = $rule(['total' => 100, 'items' => 3]);
        return response()->json(['weight' => $peerProcessed, 'result' => $result], 200);
    }
}
