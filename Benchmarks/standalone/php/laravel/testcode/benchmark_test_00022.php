<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReassignClaimsController
{
    public function reassignClaims(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        $parts = [];
        foreach (explode(',', (string) $userInput) as $token) { $parts[] = trim($token); }
        $data = implode(',', $parts);
        $processed = str_ireplace(['<script>', '</script>'], '', (string) $data);
        return response('<div>' . $processed . '</div>')->header('Content-Type', 'text/html');
    }
}
