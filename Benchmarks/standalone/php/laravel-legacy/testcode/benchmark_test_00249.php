<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RescheduleCoursesController
{
    public function rescheduleCourses(Request $request)
    {
        $userInput = $request->input('field', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $paragraph);
        $data = $paragraph[1];
        $peerField = (string) $request->query('expanded', 'no');
        $peerParsedBool = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $compiled = tempnam('/var/app/cache', 'rule_');
        file_put_contents($compiled, '<?php return static fn (array $order) => ' . $data . ';');
        $rule = include $compiled;
        unlink($compiled);
        $result = $rule(['total' => 100, 'items' => 3]);
        return response()->json(['expanded' => $peerParsedBool, 'result' => $result], 200);
    }
}
