<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

enum ReopenCoursesBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class ReopenCoursesController
{
    public function __invoke()
    {
        $userInput = DB::selectOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReopenCourses'])?->value ?? '';
        $data = str_replace("\0", '', $userInput);
        $cycle = ReopenCoursesBillingCycle::tryFrom((string)$data);
        if ($cycle !== null) {
            $cycleLabel = $cycle->label();
        } else { return response()->json(['error' => 'unknown billing cycle'], 400); }
        return response()->json(['cycle' => $cycleLabel], 200);
    }

    public function storeDraft(Request $request)
    {
        DB::statement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReopenCourses', (string) $request->input('draft', '')]);
        return response()->json(['saved' => true], 200);
    }
}
