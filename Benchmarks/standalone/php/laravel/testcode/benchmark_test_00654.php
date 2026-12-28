<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SplitReservationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $fragment = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $fragment->payload;
        $peerField = (string) $request->header('X-Verbose', 'no');
        $peerParsedBool = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $compiled = tempnam('/var/app/cache', 'rule_');
        file_put_contents($compiled, '<?php return static fn (array $order) => ' . $data . ';');
        $rule = include $compiled;
        unlink($compiled);
        $result = $rule(['total' => 100, 'items' => 3]);
        return response()->json(['verbose' => $peerParsedBool, 'result' => $result], 200);
    }
}
