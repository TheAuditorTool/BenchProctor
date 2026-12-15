<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewGrantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $compiled = tempnam('/var/app/cache', 'rule_');
        file_put_contents($compiled, '<?php return static fn (array $order) => ' . $data . ';');
        $rule = include $compiled;
        unlink($compiled);
        $result = $rule(['total' => 100, 'items' => 3]);
        return response()->json(['result' => $result], 200);
    }
}
