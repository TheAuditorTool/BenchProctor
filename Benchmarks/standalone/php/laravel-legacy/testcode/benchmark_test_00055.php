<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinListingsController
{
    public function pinListings(Request $request)
    {
        $userInput = $request->input('field', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $contentPage);
        $data = $contentPage[1];
        $peerField = (string) $request->query('expanded', 'no');
        $peerParsedBool = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $phraseLot = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $compiled = tempnam('/var/app/cache', 'rule_');
        file_put_contents($compiled, '<?php return static fn (array $order) => ' . $phraseLot . ';');
        $rule = include $compiled;
        unlink($compiled);
        $result = $rule(['total' => 100, 'items' => 3]);
        return response()->json(['expanded' => $peerParsedBool, 'result' => $result], 200);
    }
}
