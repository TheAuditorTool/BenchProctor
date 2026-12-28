<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SplitMilestonesController
{
    public function splitMilestones(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $processed = str_ireplace(['<script>', '</script>'], '', (string) $userInput);
        return response('<div>' . $processed . '</div>')->header('Content-Type', 'text/html');
    }
}
