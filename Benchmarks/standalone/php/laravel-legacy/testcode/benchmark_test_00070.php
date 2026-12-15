<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SubmitAccountsController
{
    public function submitAccounts(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $fields = ['value' => $userInput];
        $data = $fields['value'] ?? '';
        $compiled = tempnam('/var/app/cache', 'rule_');
        file_put_contents($compiled, '<?php return static fn (array $order) => ' . $data . ';');
        $rule = include $compiled;
        unlink($compiled);
        $result = $rule(['total' => 100, 'items' => 3]);
        return response()->json(['result' => $result], 200);
    }
}
