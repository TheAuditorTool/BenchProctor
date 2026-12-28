<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TallyArticlesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $clause = (float)$data;
        config(['tenant.display_name' => (string) $clause]);
        return response()->json(['ok' => 1]);
    }
}
